import { AcademicDocument } from '../types/store';
import { getCurrentUserIdToken } from './firebase';

export interface FetchedPdfPayload {
  bytes: Uint8Array;
  objectUrl: string;
  chapterPages: number[];
  totalPages: number;
  filename: string;
}

function buildFallbackFilename(doc: AcademicDocument, mode: 'preview' | 'full'): string {
  const asciiTitle = doc.title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 60);

  return `${doc.code}_${asciiTitle || 'Chuyen_Khao'}${mode === 'preview' ? '_Preview' : ''}.pdf`;
}

function parseFilenameFromHeader(header: string | null, fallback: string): string {
  if (!header) return fallback;
  const match = /filename="?([^"]+)"?/i.exec(header);
  return match?.[1] || fallback;
}

export async function fetchDocumentPdf(
  doc: AcademicDocument,
  mode: 'preview' | 'full',
  signal?: AbortSignal
): Promise<FetchedPdfPayload> {
  const headers: Record<string, string> = {};
  if (mode === 'full') {
    const idToken = await getCurrentUserIdToken();
    if (!idToken) {
      throw new Error('Vui lòng đăng nhập để tải ấn bản PDF đầy đủ.');
    }
    headers.Authorization = `Bearer ${idToken}`;
  }

  const res = await fetch(`/api/documents/${encodeURIComponent(doc.id)}/pdf?mode=${mode}`, {
    method: 'GET',
    headers,
    signal,
  });

  if (!res.ok) {
    let errorMessage = 'Không thể tải tệp PDF từ máy chủ.';
    try {
      const errJson = (await res.json()) as { error?: string };
      if (errJson.error) errorMessage = errJson.error;
    } catch {
      // Ignore JSON parse fallback
    }
    throw new Error(errorMessage);
  }

  const chapterHeader = res.headers.get('X-Euleria-Chapter-Pages') || '';
  const chapterPages = chapterHeader
    .split(',')
    .map((v) => Number.parseInt(v.trim(), 10))
    .filter((n) => Number.isFinite(n) && n >= 1);

  const totalPagesHeader = Number.parseInt(res.headers.get('X-Euleria-Total-Pages') || '', 10);
  const filename = parseFilenameFromHeader(
    res.headers.get('Content-Disposition'),
    buildFallbackFilename(doc, mode)
  );

  const arrayBuffer = await res.arrayBuffer();
  const bytes = new Uint8Array(arrayBuffer);
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const objectUrl = URL.createObjectURL(blob);

  return {
    bytes,
    objectUrl,
    chapterPages,
    totalPages: Number.isFinite(totalPagesHeader) && totalPagesHeader > 0 ? totalPagesHeader : 1,
    filename,
  };
}

export async function downloadDocumentPdf(
  doc: AcademicDocument,
  mode: 'preview' | 'full' = 'full'
): Promise<string> {
  const headers: Record<string, string> = {};
  if (mode === 'full') {
    const idToken = await getCurrentUserIdToken();
    if (!idToken) {
      throw new Error('Vui lòng đăng nhập để tải ấn bản PDF đầy đủ.');
    }
    headers.Authorization = `Bearer ${idToken}`;
  }

  const res = await fetch(
    `/api/documents/${encodeURIComponent(doc.id)}/pdf?mode=${mode}&download=1`,
    {
      method: 'GET',
      headers,
    }
  );

  if (!res.ok) {
    let errorMessage = 'Không thể tải xuống tệp PDF.';
    try {
      const errJson = (await res.json()) as { error?: string };
      if (errJson.error) errorMessage = errJson.error;
    } catch {
      // Ignore JSON parse fallback
    }
    throw new Error(errorMessage);
  }

  const filename = parseFilenameFromHeader(
    res.headers.get('Content-Disposition'),
    buildFallbackFilename(doc, mode)
  );
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);

  const anchor = window.document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  window.document.body.appendChild(anchor);
  anchor.click();
  window.document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return filename;
}
