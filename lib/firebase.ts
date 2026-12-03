import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import {
  AcademicDocument,
  BuyerReview,
  CartItem,
  LibraryEntry,
  PricingTier,
  ReadingStatus,
  ReviewSubmissionInput,
} from '../types/store';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;
export async function testFirestoreConnection(): Promise<void> {
  if (typeof window === 'undefined' || connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export async function signInWithGoogle(): Promise<User> {
  const credential = await signInWithPopup(auth, googleProvider);
  await ensureUserProfile(credential.user);
  return credential.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function getCurrentUserIdToken(): Promise<string | null> {
  if (!auth.currentUser) return null;
  return await auth.currentUser.getIdToken();
}

export function subscribeToAuthState(callback: (user: User | null) => void): Unsubscribe {
  return onAuthStateChanged(auth, callback);
}

const inFlightProfileSync = new Map<string, Promise<void>>();

export async function ensureUserProfile(user: User): Promise<void> {
  const existingPromise = inFlightProfileSync.get(user.uid);
  if (existingPromise) {
    return existingPromise;
  }

  const syncPromise = (async () => {
    const userPath = `users/${user.uid}`;
    const userRef = doc(db, 'users', user.uid);
    const safeEmail = (user.email || `${user.uid}@euleria.local`).slice(0, 254);
    const safeName = (user.displayName || user.email?.split('@')[0] || 'Độc giả Euleria').slice(
      0,
      120
    );
    const safePhoto = user.photoURL ? user.photoURL.slice(0, 512) : undefined;

    try {
      await runTransaction(db, async (transaction) => {
        const snap = await transaction.get(userRef);
        if (!snap.exists()) {
          const createPayload: Record<string, unknown> = {
            uid: user.uid,
            email: safeEmail,
            displayName: safeName,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (safePhoto) {
            createPayload.photoURL = safePhoto;
          }
          transaction.set(userRef, createPayload);
        } else {
          const existingData = snap.data();
          const needsUpdate =
            existingData.email !== safeEmail ||
            existingData.displayName !== safeName ||
            (safePhoto ? existingData.photoURL !== safePhoto : false);

          if (needsUpdate) {
            const updatePayload: Record<string, unknown> = {
              email: safeEmail,
              displayName: safeName,
              updatedAt: serverTimestamp(),
            };
            if (safePhoto) {
              updatePayload.photoURL = safePhoto;
            }
            transaction.update(userRef, updatePayload);
          }
        }
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, userPath);
    }
  })();

  inFlightProfileSync.set(user.uid, syncPromise);
  try {
    await syncPromise;
  } finally {
    if (inFlightProfileSync.get(user.uid) === syncPromise) {
      inFlightProfileSync.delete(user.uid);
    }
  }
}

export function subscribeToUserLibrary(
  uid: string,
  onData: (entries: Record<string, LibraryEntry>) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const libraryPath = `users/${uid}/library`;
  const libraryQuery = query(
    collection(db, 'users', uid, 'library'),
    where('ownerId', '==', uid)
  );

  return onSnapshot(
    libraryQuery,
    (snapshot) => {
      const entries: Record<string, LibraryEntry> = {};
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        entries[docSnap.id] = {
          documentId: String(data.documentId || docSnap.id),
          purchasedTier: data.purchasedTier === 'master' ? 'master' : 'standard',
          purchasedAt: String(data.purchasedAt || ''),
          status:
            data.status === 'completed' || data.status === 'reading' ? data.status : 'unread',
          progressPercent: Number(data.progressPercent || 0),
          lastReadPage: Number(data.lastReadPage || 1),
          personalNotes: String(data.personalNotes || ''),
        };
      });
      onData(entries);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, libraryPath);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function savePurchasedItemsToFirestore(
  uid: string,
  items: CartItem[],
  documents: AcademicDocument[]
): Promise<void> {
  if (items.length === 0) return;
  const user = auth.currentUser;
  if (user && user.uid === uid) {
    await ensureUserProfile(user);
  }

  const today = new Date().toLocaleDateString('vi-VN').slice(0, 32);
  const batch = writeBatch(db);
  const libraryPath = `users/${uid}/library`;

  for (const item of items) {
    const docMeta = documents.find((d) => d.id === item.documentId);
    if (!docMeta) continue;
    const entryRef = doc(db, 'users', uid, 'library', item.documentId);
    batch.set(entryRef, {
      documentId: item.documentId,
      ownerId: uid,
      purchasedTier: item.tier,
      purchasedAt: today,
      status: 'unread',
      progressPercent: 0,
      lastReadPage: 1,
      personalNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, libraryPath);
  }
}

export async function updateLibraryEntryInFirestore(
  uid: string,
  docId: string,
  status: ReadingStatus,
  progressPercent: number,
  lastReadPage: number,
  personalNotes: string
): Promise<void> {
  const entryPath = `users/${uid}/library/${docId}`;
  const entryRef = doc(db, 'users', uid, 'library', docId);
  const clampedProgress = Math.max(0, Math.min(100, Math.round(progressPercent)));
  const clampedPage = Math.max(0, Math.min(5000, Math.round(lastReadPage)));
  const safeNotes = personalNotes.slice(0, 2000);

  try {
    await updateDoc(entryRef, {
      status,
      progressPercent: clampedProgress,
      lastReadPage: clampedPage,
      personalNotes: safeNotes,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, entryPath);
  }
}

export async function seedDemoLibraryInFirestore(
  uid: string,
  demoEntries: Record<string, LibraryEntry>
): Promise<void> {
  const user = auth.currentUser;
  if (user && user.uid === uid) {
    await ensureUserProfile(user);
  }

  const batch = writeBatch(db);
  const libraryPath = `users/${uid}/library`;

  Object.values(demoEntries).forEach((entry) => {
    const entryRef = doc(db, 'users', uid, 'library', entry.documentId);
    batch.set(entryRef, {
      documentId: entry.documentId,
      ownerId: uid,
      purchasedTier: entry.purchasedTier,
      purchasedAt: entry.purchasedAt.slice(0, 32),
      status: entry.status,
      progressPercent: Math.max(0, Math.min(100, Math.round(entry.progressPercent))),
      lastReadPage: Math.max(0, Math.min(5000, Math.round(entry.lastReadPage))),
      personalNotes: entry.personalNotes.slice(0, 2000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, libraryPath);
  }
}

export function subscribeToAllReviews(
  onData: (reviewsByDoc: Record<string, BuyerReview[]>) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  const reviewsPath = 'reviews';
  const reviewsQuery = query(collection(db, 'reviews'), where('rating', '>=', 1));

  return onSnapshot(
    reviewsQuery,
    (snapshot) => {
      const grouped: Record<string, Array<{ review: BuyerReview; sortTime: number }>> = {};

      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const documentId = String(data.documentId || '');
        if (!documentId) return;

        const updatedDate =
          typeof data.updatedAt?.toDate === 'function'
            ? (data.updatedAt.toDate() as Date)
            : typeof data.createdAt?.toDate === 'function'
              ? (data.createdAt.toDate() as Date)
              : null;

        const review: BuyerReview = {
          id: String(data.id || docSnap.id),
          documentId,
          authorId: String(data.authorId || ''),
          reviewerName: String(data.authorName || 'Độc giả Euleria'),
          role: String(data.role || 'Độc giả'),
          organization: String(data.organization || ''),
          rating: Number(data.rating || 5),
          date: updatedDate ? updatedDate.toLocaleDateString('vi-VN') : '',
          verifiedTier: data.verifiedTier === 'master' ? 'master' : 'standard',
          comment: String(data.comment || ''),
          outcome: String(data.outcome || ''),
        };

        if (!grouped[documentId]) {
          grouped[documentId] = [];
        }
        grouped[documentId].push({
          review,
          sortTime: updatedDate ? updatedDate.getTime() : 0,
        });
      });

      const result: Record<string, BuyerReview[]> = {};
      Object.entries(grouped).forEach(([docId, items]) => {
        items.sort((a, b) => b.sortTime - a.sortTime);
        result[docId] = items.map((item) => item.review);
      });

      onData(result);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, reviewsPath);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function submitDocumentReview(
  uid: string,
  docId: string,
  verifiedTier: PricingTier,
  input: ReviewSubmissionInput
): Promise<void> {
  const safeAuthorName = input.authorName.trim().slice(0, 80);
  const safeRole = input.role.trim().slice(0, 80);
  const safeOrganization = input.organization.trim().slice(0, 120);
  const safeComment = input.comment.trim().slice(0, 1000);
  const safeOutcome = input.outcome.trim().slice(0, 200);
  const safeRating = Math.max(1, Math.min(5, Math.round(input.rating)));

  if (safeAuthorName.length < 1) {
    throw new Error('Vui lòng nhập tên hiển thị.');
  }
  if (safeRole.length < 1) {
    throw new Error('Vui lòng chọn vai trò học thuật.');
  }
  if (safeComment.length < 10) {
    throw new Error('Nội dung nhận xét cần tối thiểu 10 ký tự.');
  }

  const reviewId = `${docId}__${uid}`;
  const reviewPath = `reviews/${reviewId}`;
  const reviewRef = doc(db, 'reviews', reviewId);

  let exists = false;
  try {
    const existingSnap = await getDoc(reviewRef);
    exists = existingSnap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, reviewPath);
  }

  try {
    if (!exists) {
      await setDoc(reviewRef, {
        id: reviewId,
        documentId: docId,
        authorId: uid,
        authorName: safeAuthorName,
        role: safeRole,
        organization: safeOrganization,
        rating: safeRating,
        comment: safeComment,
        outcome: safeOutcome,
        verifiedTier,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(reviewRef, {
        authorName: safeAuthorName,
        role: safeRole,
        organization: safeOrganization,
        rating: safeRating,
        comment: safeComment,
        outcome: safeOutcome,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, exists ? OperationType.UPDATE : OperationType.CREATE, reviewPath);
  }
}
