'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  RefreshCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AcademicDocument } from '../../types/store';
import { downloadDocumentPdf, fetchDocumentPdf } from '../../lib/pdfClient';

interface PdfViewerPanelProps {
  document: AcademicDocument;
  isOwned: boolean;
  targetPage: number;
  onPageChange: (pageNumber: number, totalPages: number) => void;
  onUserPageChange?: (pageNumber: number, totalPages: number) => void;
  onChapterPagesLoaded?: (chapterPages: number[]) => void;
  extraToolbarActions?: React.ReactNode;
}

export const PdfViewerPanel: React.FC<PdfViewerPanelProps> = ({
  document: doc,
  isOwned,
  targetPage,
  onPageChange,
  onUserPageChange,
  onChapterPagesLoaded,
  extraToolbarActions,
}) => {
  const mode = isOwned ? 'full' : 'preview';

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRenderingPage, setIsRenderingPage] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [useNativeFallback, setUseNativeFallback] = useState<boolean>(false);
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [containerWidthTick, setContainerWidthTick] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const onPageChangeRef = useRef(onPageChange);
  const onUserPageChangeRef = useRef(onUserPageChange);
  const onChapterPagesLoadedRef = useRef(onChapterPagesLoaded);

  useEffect(() => {
    onPageChangeRef.current = onPageChange;
  }, [onPageChange]);

  useEffect(() => {
    onUserPageChangeRef.current = onUserPageChange;
  }, [onUserPageChange]);

  useEffect(() => {
    onChapterPagesLoadedRef.current = onChapterPagesLoaded;
  }, [onChapterPagesLoaded]);

  // Re-render PDF sharply when modal toggles fullscreen or collapses sidebar
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    let lastWidth = Math.round(el.clientWidth);

    const observer = new ResizeObserver((entries) => {
      const nextWidth = Math.round(entries[0]?.contentRect.width || el.clientWidth);
      if (Math.abs(nextWidth - lastWidth) < 12) return;
      lastWidth = nextWidth;
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        setContainerWidthTick((t) => t + 1);
      }, 120);
    });

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let activeUrl: string | null = null;
    let activeTask: { destroy: () => Promise<void> } | null = null;
    let loadedProxy: PDFDocumentProxy | null = null;
    let isCancelled = false;

    setIsLoading(true);
    setError(null);
    setUseNativeFallback(false);
    setPdfDoc(null);

    (async () => {
      try {
        const payload = await fetchDocumentPdf(doc, mode, controller.signal);
        if (isCancelled) {
          URL.revokeObjectURL(payload.objectUrl);
          return;
        }
        activeUrl = payload.objectUrl;
        setObjectUrl(payload.objectUrl);
        if (payload.chapterPages.length > 0) {
          onChapterPagesLoadedRef.current?.(payload.chapterPages);
        }

        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

        const loadingTask = pdfjsLib.getDocument({ data: payload.bytes });
        activeTask = loadingTask;
        const proxy = await loadingTask.promise;
        if (isCancelled) {
          await proxy.cleanup();
          await loadingTask.destroy();
          return;
        }

        loadedProxy = proxy;
        setPdfDoc(proxy);
        setTotalPages(proxy.numPages);
        const initialPage = Math.max(1, Math.min(proxy.numPages, targetPage || 1));
        setCurrentPage(initialPage);
        onPageChangeRef.current(initialPage, proxy.numPages);
        setIsLoading(false);
      } catch (err) {
        if (isCancelled || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        setError(err instanceof Error ? err.message : 'Không thể tải tài liệu PDF.');
        setIsLoading(false);
      }
    })();

    return () => {
      isCancelled = true;
      controller.abort();
      if (activeUrl) {
        URL.revokeObjectURL(activeUrl);
      }
      if (loadedProxy) {
        loadedProxy.cleanup().catch(() => {});
      }
      if (activeTask) {
        activeTask.destroy().catch(() => {});
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc.id, mode, reloadKey]);

  // Sync external chapter jump (targetPage)
  useEffect(() => {
    if (!pdfDoc) return;
    const clamped = Math.max(1, Math.min(totalPages, targetPage));
    setCurrentPage((prev) => (prev === clamped ? prev : clamped));
  }, [targetPage, pdfDoc, totalPages]);

  // Render active PDF page onto HiDPI canvas
  useEffect(() => {
    if (!pdfDoc || useNativeFallback) return;
    let isCancelled = false;

    const renderPage = async () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      setIsRenderingPage(true);
      try {
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
        }

        const page = await pdfDoc.getPage(currentPage);
        if (isCancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const containerWidth = Math.max(300, container.clientWidth - 24);
        const fitScale = Math.min(1.6, containerWidth / baseViewport.width);
        const effectiveScale = fitScale * zoom;
        const viewport = page.getViewport({ scale: effectiveScale });
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const transform =
          outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined;

        const task = page.render({
          canvas,
          viewport,
          transform,
        });
        renderTaskRef.current = task;
        await task.promise;
        if (!isCancelled) {
          onPageChangeRef.current(currentPage, totalPages);
        }
      } catch (err) {
        if (
          isCancelled ||
          (err instanceof Error && err.name === 'RenderingCancelledException')
        ) {
          return;
        }
        // Fallback smoothly to native browser <object> PDF viewer if canvas render fails
        setUseNativeFallback(true);
      } finally {
        if (!isCancelled) {
          setIsRenderingPage(false);
        }
      }
    };

    renderPage();

    return () => {
      isCancelled = true;
      renderTaskRef.current?.cancel();
    };
  }, [pdfDoc, currentPage, zoom, totalPages, useNativeFallback, containerWidthTick]);

  const goToPage = useCallback(
    (nextPage: number) => {
      const clamped = Math.max(1, Math.min(totalPages, nextPage));
      setCurrentPage(clamped);
      onPageChangeRef.current(clamped, totalPages);
      onUserPageChangeRef.current?.(clamped, totalPages);
    },
    [totalPages]
  );

  // Support ArrowLeft/ArrowRight page flipping when not typing in form fields
  useEffect(() => {
    if (!pdfDoc || isLoading || useNativeFallback) return;
    const handleArrowNav = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && currentPage > 1) {
        e.preventDefault();
        goToPage(currentPage - 1);
      } else if (e.key === 'ArrowRight' && currentPage < totalPages) {
        e.preventDefault();
        goToPage(currentPage + 1);
      }
    };
    window.addEventListener('keydown', handleArrowNav);
    return () => window.removeEventListener('keydown', handleArrowNav);
  }, [pdfDoc, isLoading, useNativeFallback, currentPage, totalPages, goToPage]);

  const handleQuickDownload = async () => {
    try {
      await downloadDocumentPdf(doc, mode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải xuống file PDF.');
    }
  };

  if (error) {
    return (
      <div className="rounded-xl bg-white dark:bg-[#111827] border border-rose-200 dark:border-rose-500/30 p-8 text-center space-y-4">
        <AlertTriangle className="w-8 h-8 text-amber-600 mx-auto" />
        <div className="space-y-1">
          <h4 className="font-serif-academic text-base font-bold text-[#0F172A] dark:text-white">
            Không thể hiển thị tệp PDF trực tuyến
          </h4>
          <p className="text-xs text-[#475569] dark:text-slate-300 max-w-md mx-auto">{error}</p>
        </div>
        <button
          type="button"
          onClick={() => setReloadKey((k) => k + 1)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Thử tải lại PDF</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* PDF Toolbar */}
      <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono-tabular">
          <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span className="font-semibold text-[#0F172A] dark:text-white">
            {isOwned ? 'PDF Vector Đầy đủ' : 'PDF Vector Đọc thử'}
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
            ·
          </span>
          <span className="text-slate-500 dark:text-slate-400">
            Trang {currentPage} / {totalPages}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {!useNativeFallback && (
            <>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                aria-label="Thu nhỏ trang PDF"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Đặt tỷ lệ phóng 100%"
                className="px-2 py-1 rounded-lg border border-slate-200 dark:border-white/15 text-[11px] font-mono-tabular font-semibold text-[#0F172A] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))))}
                aria-label="Phóng to trang PDF"
                className="p-1.5 rounded-lg border border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {objectUrl && (
            <button
              type="button"
              onClick={() => setUseNativeFallback((v) => !v)}
              className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/15 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {useNativeFallback ? 'Xem bằng PDF.js' : 'Trình xem gốc'}
            </button>
          )}

          {extraToolbarActions}

          {isOwned && (
            <button
              type="button"
              onClick={handleQuickDownload}
              aria-label={`Tải xuống tệp PDF ${doc.code}`}
              className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>Tải PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* PDF Viewport Stage */}
      <div
        ref={containerRef}
        className="relative rounded-xl bg-[#EAE6DF] dark:bg-slate-950 border border-slate-300/80 dark:border-white/10 p-3 sm:p-5 flex flex-col items-center justify-center min-h-[460px] overflow-x-auto"
      >
        {isLoading ? (
          <div className="w-full max-w-[540px] aspect-[1/1.414] rounded-lg bg-[#FDFBF7] dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-8 space-y-4 animate-pulse">
            <div className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-7 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-28 rounded-lg bg-slate-200/80 dark:bg-slate-800/80" />
            <div className="space-y-2 pt-2">
              <div className="h-3 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 rounded bg-slate-200 dark:bg-slate-800 w-11/12" />
              <div className="h-3 rounded bg-slate-200 dark:bg-slate-800 w-4/5" />
            </div>
          </div>
        ) : useNativeFallback && objectUrl ? (
          <object
            data={`${objectUrl}#page=${currentPage}`}
            type="application/pdf"
            aria-label={`Trình xem PDF ${doc.title}`}
            className="w-full h-[640px] rounded-lg bg-white"
          >
            <div className="p-8 text-center text-xs text-slate-600 dark:text-slate-300 space-y-3">
              <p>Trình duyệt không hỗ trợ nhúng PDF trực tiếp trong khung này.</p>
              <button
                type="button"
                onClick={() => setUseNativeFallback(false)}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold cursor-pointer"
              >
                Quay lại trình đọc PDF.js
              </button>
            </div>
          </object>
        ) : (
          <div className="relative flex justify-center">
            <canvas
              ref={canvasRef}
              className="rounded-md shadow-xl bg-[#FDFBF7] block max-w-full h-auto"
            />
            {isRenderingPage && (
              <div className="absolute inset-0 rounded-md bg-white/30 dark:bg-slate-950/30 pointer-events-none" />
            )}
          </div>
        )}
      </div>

      {/* Page Navigation Bar */}
      {!isLoading && !useNativeFallback && (
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => goToPage(currentPage - 1)}
            className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 disabled:opacity-40 text-xs font-medium text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Trang trước</span>
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pgNum) => (
              <button
                key={pgNum}
                type="button"
                onClick={() => goToPage(pgNum)}
                aria-label={`Chuyển tới trang PDF ${pgNum}`}
                className={`w-8 h-8 rounded-lg font-mono-tabular text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                  currentPage === pgNum
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-indigo-400'
                }`}
              >
                {pgNum}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => goToPage(currentPage + 1)}
            className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 disabled:opacity-40 text-xs font-medium text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <span>Trang tiếp</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
