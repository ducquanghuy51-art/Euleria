'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AcademicDocument,
  AuthUser,
  BuyerReview,
  CartItem,
  LibraryEntry,
  ReadingStatus,
  ReviewSubmissionInput,
} from '../../types/store';
import {
  ensureUserProfile,
  savePurchasedItemsToFirestore,
  seedDemoLibraryInFirestore,
  signInWithGoogle,
  signOutUser,
  submitDocumentReview,
  subscribeToAllReviews,
  subscribeToAuthState,
  subscribeToUserLibrary,
  testFirestoreConnection,
  updateLibraryEntryInFirestore,
} from '../../lib/firebase';

export function useStoreAuthLibrary(
  documents: AcademicDocument[],
  initialLibrary: Record<string, LibraryEntry>
) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [library, setLibrary] = useState<Record<string, LibraryEntry>>({});
  const [reviewsByDoc, setReviewsByDoc] = useState<Record<string, BuyerReview[]>>({});
  const progressSyncTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  useEffect(() => {
    testFirestoreConnection();

    const unsubscribeAuth = subscribeToAuthState((firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName:
            firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Độc giả Euleria',
          photoURL: firebaseUser.photoURL,
        });
        ensureUserProfile(firebaseUser).catch((err) => {
          console.error('Failed to sync user profile:', err);
        });
      } else {
        setUser(null);
        setLibrary({});
      }
      setIsAuthReady(true);
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!isAuthReady || !user) {
      setLibrary({});
      return;
    }

    const unsubscribeLibrary = subscribeToUserLibrary(
      user.uid,
      (entries) => {
        setLibrary(entries);
      },
      (err) => {
        console.error('Library subscription error:', err);
      }
    );

    return () => unsubscribeLibrary();
  }, [isAuthReady, user]);

  useEffect(() => {
    if (!isAuthReady) return;

    const unsubscribeReviews = subscribeToAllReviews(
      (groupedReviews) => {
        setReviewsByDoc(groupedReviews);
      },
      (err) => {
        console.error('Reviews subscription error:', err);
      }
    );

    return () => unsubscribeReviews();
  }, [isAuthReady]);

  const signIn = useCallback(async () => {
    setIsAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const message =
        err instanceof Error && err.message.includes('popup-closed-by-user')
          ? 'Cửa sổ đăng nhập đã đóng trước khi hoàn tất.'
          : 'Không thể đăng nhập bằng Google. Vui lòng thử lại.';
      setAuthError(message);
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    await signOutUser();
    setLibrary({});
  }, []);

  const seedDemoLibrary = useCallback(async () => {
    if (!user) return;
    await seedDemoLibraryInFirestore(user.uid, initialLibrary);
  }, [user, initialLibrary]);

  const persistPurchasedItems = useCallback(
    async (purchasedItems: CartItem[]) => {
      if (!user) return;
      await savePurchasedItemsToFirestore(user.uid, purchasedItems, documents);
    },
    [user, documents]
  );

  const updateLibraryProgress = useCallback(
    (
      docId: string,
      status: ReadingStatus,
      progressPercent: number,
      notes: string,
      explicitLastReadPage?: number
    ) => {
      const doc = documents.find((d) => d.id === docId);
      const totalPages = doc ? doc.pages : 300;
      const safeProgress = Math.max(0, Math.min(100, Math.round(progressPercent)));
      const derivedPage = Math.max(1, Math.min(5000, Math.round((safeProgress / 100) * totalPages)));
      const lastReadPage =
        typeof explicitLastReadPage === 'number' && Number.isFinite(explicitLastReadPage)
          ? Math.max(1, Math.min(5000, Math.round(explicitLastReadPage)))
          : derivedPage;
      const safeNotes = notes.slice(0, 2000);

      setLibrary((prev) => {
        const existing = prev[docId];
        if (!existing) return prev;
        return {
          ...prev,
          [docId]: {
            ...existing,
            status,
            progressPercent: safeProgress,
            lastReadPage,
            personalNotes: safeNotes,
          },
        };
      });

      if (!user) return;
      if (progressSyncTimers.current[docId]) {
        clearTimeout(progressSyncTimers.current[docId]);
      }
      progressSyncTimers.current[docId] = setTimeout(() => {
        updateLibraryEntryInFirestore(
          user.uid,
          docId,
          status,
          safeProgress,
          lastReadPage,
          safeNotes
        ).catch((err) => {
          console.error('Failed to update library progress:', err);
        });
      }, 450);
    },
    [documents, user]
  );

  const submitReview = useCallback(
    async (docId: string, input: ReviewSubmissionInput) => {
      const entry = library[docId];
      if (!user || !entry) {
        throw new Error('Chỉ độc giả đã sở hữu chuyên khảo mới có thể gửi đánh giá.');
      }
      await submitDocumentReview(user.uid, docId, entry.purchasedTier, input);
    },
    [library, user]
  );

  return {
    user,
    isAuthReady,
    isAuthLoading,
    authError,
    library,
    reviewsByDoc,
    signIn,
    signOut,
    seedDemoLibrary,
    persistPurchasedItems,
    updateLibraryProgress,
    submitReview,
  };
}
