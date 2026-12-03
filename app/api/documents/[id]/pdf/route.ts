import { NextRequest, NextResponse } from 'next/server';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import firebaseConfig from '../../../../../firebase-applet-config.json';
import { VISIBLE_ACADEMIC_DOCUMENTS } from '../../../../../data/documents';
import { generateDocumentPdf, PdfAccessMode } from '../../../../../lib/pdfGenerator';
import { PricingTier } from '../../../../../types/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

function getFirebaseAdminApp() {
  if (getApps().length > 0) {
    return getApp();
  }
  return initializeApp({
    projectId: firebaseConfig.projectId,
  });
}

function buildSafePdfFilename(code: string, title: string, mode: PdfAccessMode): string {
  const asciiTitle = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 60);

  const safeCode = code.replace(/[^a-zA-Z0-9_-]/g, '');
  const suffix = mode === 'preview' ? '_Preview' : '';
  return `${safeCode}_${asciiTitle || 'Chuyen_Khao'}${suffix}.pdf`;
}

async function verifyLibraryOwnershipViaFirestoreRest(
  idToken: string,
  uid: string,
  docId: string
): Promise<{ owned: boolean; purchasedTier?: PricingTier; purchasedAt?: string }> {
  const dbId = firebaseConfig.firestoreDatabaseId || '(default)';
  const endpoint = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    firebaseConfig.projectId
  )}/databases/${encodeURIComponent(dbId)}/documents/users/${encodeURIComponent(
    uid
  )}/library/${encodeURIComponent(docId)}`;

  const res = await fetch(endpoint, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    return { owned: false };
  }

  const payload = (await res.json()) as {
    fields?: {
      purchasedTier?: { stringValue?: string };
      purchasedAt?: { stringValue?: string };
    };
  };

  const tierRaw = payload.fields?.purchasedTier?.stringValue;
  const purchasedTier: PricingTier = tierRaw === 'master' ? 'master' : 'standard';
  const purchasedAt = payload.fields?.purchasedAt?.stringValue || '';

  return {
    owned: true,
    purchasedTier,
    purchasedAt,
  };
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id || !VALID_ID_REGEX.test(id)) {
    return NextResponse.json({ error: 'Mã chuyên khảo không hợp lệ.' }, { status: 400 });
  }

  const docMeta = VISIBLE_ACADEMIC_DOCUMENTS.find((d) => d.id === id);
  if (!docMeta) {
    return NextResponse.json({ error: 'Không tìm thấy chuyên khảo yêu cầu.' }, { status: 404 });
  }

  const modeParam = request.nextUrl.searchParams.get('mode') || 'preview';
  if (modeParam !== 'preview' && modeParam !== 'full') {
    return NextResponse.json({ error: 'Chế độ truy cập PDF không hợp lệ.' }, { status: 400 });
  }
  const mode: PdfAccessMode = modeParam;

  const downloadParam = request.nextUrl.searchParams.get('download');
  const isDownload = downloadParam === '1' || downloadParam === 'true';

  let ownerEmail: string | undefined;
  let purchasedTier: PricingTier | undefined;
  let purchasedAt: string | undefined;

  if (mode === 'full') {
    const authHeader = request.headers.get('authorization') || '';
    const bearerMatch = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
    if (!bearerMatch?.[1]) {
      return NextResponse.json(
        { error: 'Vui lòng đăng nhập tài khoản đã sở hữu để đọc bản đầy đủ.' },
        { status: 401 }
      );
    }

    const idToken = bearerMatch[1].trim();
    let decodedUid = '';
    try {
      const adminApp = getFirebaseAdminApp();
      const decoded = await getAuth(adminApp).verifyIdToken(idToken);
      if (!decoded.uid || !VALID_ID_REGEX.test(decoded.uid)) {
        return NextResponse.json({ error: 'Phiên đăng nhập không hợp lệ.' }, { status: 401 });
      }
      if (decoded.email_verified !== true) {
        return NextResponse.json(
          { error: 'Tài khoản Google chưa được xác minh email.' },
          { status: 403 }
        );
      }
      decodedUid = decoded.uid;
      ownerEmail = typeof decoded.email === 'string' ? decoded.email : undefined;
    } catch {
      return NextResponse.json(
        { error: 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ.' },
        { status: 401 }
      );
    }

    const ownership = await verifyLibraryOwnershipViaFirestoreRest(idToken, decodedUid, docMeta.id);
    if (!ownership.owned) {
      return NextResponse.json(
        { error: 'Tài khoản của bạn chưa sở hữu chuyên khảo này trong Thư viện.' },
        { status: 403 }
      );
    }
    purchasedTier = ownership.purchasedTier;
    purchasedAt = ownership.purchasedAt;
  }

  const { pdfBytes, chapterPages, totalPages } = await generateDocumentPdf(docMeta, {
    mode,
    ownerEmail,
    purchasedTier,
    purchasedAt,
  });

  const filename = buildSafePdfFilename(docMeta.code, docMeta.title, mode);
  const disposition = isDownload ? 'attachment' : 'inline';

  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${disposition}; filename="${filename}"`,
      'Cache-Control': mode === 'full' ? 'private, no-store' : 'public, max-age=300',
      'X-Content-Type-Options': 'nosniff',
      'X-Euleria-Chapter-Pages': chapterPages.join(','),
      'X-Euleria-Total-Pages': String(totalPages),
      'X-Euleria-Pdf-Mode': mode,
    },
  });
}
