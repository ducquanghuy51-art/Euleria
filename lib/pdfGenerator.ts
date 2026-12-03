import fs from 'node:fs/promises';
import path from 'node:path';
import fontkit from '@pdf-lib/fontkit';
import { PDFDocument, PDFFont, PDFPage, rgb, degrees } from 'pdf-lib';
import { AcademicDocument, ENABLE_LATEX_SALES, PricingTier } from '../types/store';

export type PdfAccessMode = 'preview' | 'full';

export interface GeneratePdfOptions {
  mode: PdfAccessMode;
  ownerEmail?: string;
  purchasedTier?: PricingTier;
  purchasedAt?: string;
}

export interface GeneratedPdfResult {
  pdfBytes: Uint8Array;
  chapterPages: number[];
  totalPages: number;
}

interface FontBundle {
  serif: Uint8Array;
  serifBold: Uint8Array;
  sans: Uint8Array;
  sansBold: Uint8Array;
  mono: Uint8Array;
}

let cachedFontBundlePromise: Promise<FontBundle> | null = null;

async function loadFontFile(filename: string): Promise<Uint8Array> {
  const localFontPath = path.join(process.cwd(), 'assets', 'fonts', filename);
  try {
    return await fs.readFile(localFontPath);
  } catch {
    const systemFontPath = path.join('/usr/share/fonts/truetype/dejavu', filename);
    return await fs.readFile(systemFontPath);
  }
}

async function getFontBundle(): Promise<FontBundle> {
  if (!cachedFontBundlePromise) {
    cachedFontBundlePromise = Promise.all([
      loadFontFile('DejaVuSerif.ttf'),
      loadFontFile('DejaVuSerif-Bold.ttf'),
      loadFontFile('DejaVuSans.ttf'),
      loadFontFile('DejaVuSans-Bold.ttf'),
      loadFontFile('DejaVuSansMono.ttf'),
    ]).then(([serif, serifBold, sans, sansBold, mono]) => ({
      serif,
      serifBold,
      sans,
      sansBold,
      mono,
    }));
  }
  return cachedFontBundlePromise;
}

const CHAR_FALLBACKS: Record<string, string> = {
  'ℓ': 'l',
  'ℕ': 'N',
  'ℤ': 'Z',
  'ℚ': 'Q',
  'ℝ': 'R',
  'ℂ': 'C',
  'ℙ': 'P',
  '⟹': '=>',
  '⟺': '<=>',
  '⇒': '=>',
  '⇔': '<=>',
  '∎': '■',
};

function sanitizeForFont(text: string, font: PDFFont): string {
  const normalized = text.replace(/\r\n/g, '\n').replace(/\t/g, '  ');
  let out = '';
  for (const ch of normalized) {
    if (ch === '\n') {
      out += '\n';
      continue;
    }
    try {
      font.encodeText(ch);
      out += ch;
    } catch {
      const fallback = CHAR_FALLBACKS[ch] ?? '?';
      try {
        font.encodeText(fallback);
        out += fallback;
      } catch {
        out += '?';
      }
    }
  }
  return out;
}

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const clean = sanitizeForFont(text, font);
  const paragraphs = clean.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trimEnd();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
        }
        if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
          current = word;
        } else {
          // Break oversized token cleanly
          let chunk = '';
          for (const ch of word) {
            const nextChunk = chunk + ch;
            if (font.widthOfTextAtSize(nextChunk, fontSize) > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk = nextChunk;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) {
      lines.push(current);
    }
  }

  return lines;
}

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN_X = 50;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2;

const COLORS = {
  paperBg: rgb(0.992, 0.984, 0.969), // #FDFBF7
  warmBox: rgb(0.961, 0.949, 0.922), // #F5F2EB
  inkPrimary: rgb(0.059, 0.09, 0.165), // #0F172A
  inkSecondary: rgb(0.278, 0.333, 0.412), // #475569
  inkMuted: rgb(0.45, 0.5, 0.57),
  indigo: rgb(0.31, 0.275, 0.898), // #4F46E5
  navy: rgb(0.118, 0.106, 0.294), // #1E1B4B
  amber: rgb(0.851, 0.467, 0.024), // #D97706
  amberSoft: rgb(0.996, 0.965, 0.902),
  emerald: rgb(0.02, 0.588, 0.412), // #059669
  border: rgb(0.84, 0.86, 0.89),
  darkCodeBg: rgb(0.075, 0.105, 0.175),
  darkCodeText: rgb(0.98, 0.84, 0.54),
};

function drawPageChrome(
  page: PDFPage,
  fonts: { serif: PDFFont; serifBold: PDFFont; sans: PDFFont; sansBold: PDFFont; mono: PDFFont },
  doc: AcademicDocument,
  headerLabel: string,
  pageNum: number,
  totalPageLabel: string,
  isPreviewMode: boolean
) {
  page.drawRectangle({
    x: 0,
    y: 0,
    width: A4_WIDTH,
    height: A4_HEIGHT,
    color: COLORS.paperBg,
  });

  // Top running header
  page.drawText(sanitizeForFont(headerLabel, fonts.mono), {
    x: MARGIN_X,
    y: A4_HEIGHT - 36,
    size: 8,
    font: fonts.mono,
    color: COLORS.inkMuted,
  });

  const rightHeader = sanitizeForFont(`${doc.code} · EULERIA PRESS`, fonts.mono);
  const rightWidth = fonts.mono.widthOfTextAtSize(rightHeader, 8);
  page.drawText(rightHeader, {
    x: A4_WIDTH - MARGIN_X - rightWidth,
    y: A4_HEIGHT - 36,
    size: 8,
    font: fonts.mono,
    color: COLORS.indigo,
  });

  page.drawLine({
    start: { x: MARGIN_X, y: A4_HEIGHT - 44 },
    end: { x: A4_WIDTH - MARGIN_X, y: A4_HEIGHT - 44 },
    thickness: 0.75,
    color: COLORS.border,
  });

  // Subtle watermark on preview content pages
  if (isPreviewMode) {
    page.drawText(sanitizeForFont('EULERIA PRESS · BẢN ĐỌC THỬ', fonts.sansBold), {
      x: 115,
      y: 320,
      size: 24,
      font: fonts.sansBold,
      color: rgb(0.31, 0.275, 0.898),
      opacity: 0.06,
      rotate: degrees(32),
    });
  }

  // Bottom footer
  page.drawLine({
    start: { x: MARGIN_X, y: 46 },
    end: { x: A4_WIDTH - MARGIN_X, y: 46 },
    thickness: 0.5,
    color: COLORS.border,
  });

  page.drawText(sanitizeForFont(doc.title, fonts.sans), {
    x: MARGIN_X,
    y: 30,
    size: 8,
    font: fonts.sans,
    color: COLORS.inkMuted,
  });

  const pgStr = sanitizeForFont(`Trang ${pageNum} / ${totalPageLabel}`, fonts.mono);
  const pgW = fonts.mono.widthOfTextAtSize(pgStr, 8);
  page.drawText(pgStr, {
    x: A4_WIDTH - MARGIN_X - pgW,
    y: 30,
    size: 8,
    font: fonts.mono,
    color: COLORS.inkSecondary,
  });
}

function drawWrappedLines(
  page: PDFPage,
  lines: string[],
  x: number,
  startY: number,
  font: PDFFont,
  fontSize: number,
  lineHeight: number,
  color: ReturnType<typeof rgb>,
  minY = 62
): number {
  let y = startY;
  for (const line of lines) {
    if (y < minY) break;
    if (line) {
      page.drawText(line, { x, y, size: fontSize, font, color });
    }
    y -= lineHeight;
  }
  return y;
}

export async function generateDocumentPdf(
  doc: AcademicDocument,
  options: GeneratePdfOptions
): Promise<GeneratedPdfResult> {
  const { mode, ownerEmail, purchasedTier, purchasedAt } = options;
  const isPreview = mode === 'preview';
  const fontBytes = await getFontBundle();

  const pdfDoc = await PDFDocument.create();
  pdfDoc.registerFontkit(fontkit);

  const [serif, serifBold, sans, sansBold, mono] = await Promise.all([
    pdfDoc.embedFont(fontBytes.serif, { subset: true }),
    pdfDoc.embedFont(fontBytes.serifBold, { subset: true }),
    pdfDoc.embedFont(fontBytes.sans, { subset: true }),
    pdfDoc.embedFont(fontBytes.sansBold, { subset: true }),
    pdfDoc.embedFont(fontBytes.mono, { subset: true }),
  ]);

  const fonts = { serif, serifBold, sans, sansBold, mono };

  pdfDoc.setTitle(`${doc.code} — ${doc.title}`);
  pdfDoc.setAuthor(doc.authors.join(', '));
  pdfDoc.setSubject(`${doc.category} · Cấp độ ${doc.level} · Euleria Press`);
  pdfDoc.setCreator('Euleria Press Vector PDF Engine');

  // Compute deterministic page count & chapter page mapping:
  // Page 1: Cover, Page 2: TOC, Pages 3..: Chapters
  const chaptersCount = Math.max(doc.chapters.length, doc.previewPages.length);
  const pagesPerChapter = isPreview ? 1 : 2;
  const chapterPages: number[] = Array.from(
    { length: chaptersCount },
    (_, idx) => 3 + idx * pagesPerChapter
  );
  const totalPages = 2 + chaptersCount * pagesPerChapter + 1; // +1 for Final Summary / Colophon
  const totalLabel = String(totalPages);

  // =========================================================================
  // PAGE 1: COVER PAGE
  // =========================================================================
  const coverPage = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
  coverPage.drawRectangle({
    x: 0,
    y: 0,
    width: A4_WIDTH,
    height: A4_HEIGHT,
    color: COLORS.paperBg,
  });

  // Top dark navy publisher banner
  coverPage.drawRectangle({
    x: 0,
    y: A4_HEIGHT - 165,
    width: A4_WIDTH,
    height: 165,
    color: COLORS.navy,
  });
  coverPage.drawRectangle({
    x: 0,
    y: A4_HEIGHT - 170,
    width: A4_WIDTH,
    height: 5,
    color: isPreview ? COLORS.indigo : COLORS.amber,
  });

  coverPage.drawText(sanitizeForFont('EULERIA PRESS · CHUYÊN KHẢO TOÁN OLYMPIC', fonts.mono), {
    x: MARGIN_X,
    y: A4_HEIGHT - 56,
    size: 10,
    font: fonts.mono,
    color: COLORS.amber,
  });

  coverPage.drawText(
    sanitizeForFont(
      `${doc.code} · ${doc.category.toUpperCase()} · CẤP ĐỘ ${doc.level} · ĐỘ KHÓ ${doc.difficulty}/10`,
      fonts.mono
    ),
    {
      x: MARGIN_X,
      y: A4_HEIGHT - 84,
      size: 9.5,
      font: fonts.mono,
      color: rgb(0.84, 0.87, 0.94),
    }
  );

  coverPage.drawText(
    sanitizeForFont(
      isPreview
        ? 'ẤN BẢN ĐỌC THỬ (PREVIEW EDITION)'
        : `ẤN BẢN ĐẦY ĐỦ · ${
            ENABLE_LATEX_SALES && purchasedTier === 'master' ? 'MASTER EDITION' : 'STANDARD PDF'
          }`,
      fonts.sansBold
    ),
    {
      x: MARGIN_X,
      y: A4_HEIGHT - 128,
      size: 11,
      font: fonts.sansBold,
      color: rgb(1, 1, 1),
    }
  );

  let y = A4_HEIGHT - 225;
  const titleLines = wrapText(doc.title, fonts.serifBold, 24, CONTENT_WIDTH);
  y = drawWrappedLines(coverPage, titleLines, MARGIN_X, y, fonts.serifBold, 24, 32, COLORS.inkPrimary);

  y -= 8;
  const subtitleLines = wrapText(doc.subtitle, fonts.sans, 12.5, CONTENT_WIDTH);
  y = drawWrappedLines(coverPage, subtitleLines, MARGIN_X, y, fonts.sans, 12.5, 18, COLORS.inkSecondary);

  y -= 16;
  coverPage.drawText(sanitizeForFont(`Tác giả: ${doc.authors.join(' · ')}`, fonts.sansBold), {
    x: MARGIN_X,
    y,
    size: 10.5,
    font: fonts.sansBold,
    color: COLORS.indigo,
  });

  y -= 26;
  coverPage.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: A4_WIDTH - MARGIN_X, y },
    thickness: 1,
    color: COLORS.border,
  });

  y -= 22;
  const descLines = wrapText(doc.description, fonts.sans, 10.5, CONTENT_WIDTH);
  y = drawWrappedLines(coverPage, descLines, MARGIN_X, y, fonts.sans, 10.5, 16, COLORS.inkSecondary);

  // Key theorems card on cover
  y -= 18;
  const theoremBoxHeight = 36 + doc.keyTheorems.length * 18;
  coverPage.drawRectangle({
    x: MARGIN_X,
    y: y - theoremBoxHeight + 16,
    width: CONTENT_WIDTH,
    height: theoremBoxHeight,
    color: COLORS.warmBox,
    borderColor: COLORS.border,
    borderWidth: 1,
  });
  coverPage.drawText(sanitizeForFont('ĐỊNH LÝ & KỸ THUẬT TRỌNG TÂM', fonts.mono), {
    x: MARGIN_X + 16,
    y: y - 4,
    size: 9,
    font: fonts.mono,
    color: COLORS.indigo,
  });
  let ty = y - 24;
  for (const thm of doc.keyTheorems) {
    const thmLines = wrapText(`• ${thm}`, fonts.sans, 9.5, CONTENT_WIDTH - 32);
    ty = drawWrappedLines(coverPage, thmLines.slice(0, 1), MARGIN_X + 16, ty, fonts.sans, 9.5, 16, COLORS.inkPrimary);
  }

  // Bottom license / specs strip
  coverPage.drawRectangle({
    x: MARGIN_X,
    y: 72,
    width: CONTENT_WIDTH,
    height: 58,
    color: isPreview ? COLORS.amberSoft : rgb(0.925, 0.976, 0.953),
    borderColor: isPreview ? COLORS.amber : COLORS.emerald,
    borderWidth: 1,
  });

  coverPage.drawText(
    sanitizeForFont(
      isPreview
        ? `Bản đọc thử miễn phí · Chứa bìa, mục lục đầy đủ và 5 trích đoạn chương trọng tâm.`
        : `Ấn bản đã kích hoạt quyền sở hữu${ownerEmail ? ` cho ${ownerEmail}` : ''}${
            purchasedAt ? ` (${purchasedAt})` : ''
          }.`,
      fonts.sansBold
    ),
    {
      x: MARGIN_X + 14,
      y: 108,
      size: 9.5,
      font: fonts.sansBold,
      color: isPreview ? COLORS.amber : COLORS.emerald,
    }
  );
  coverPage.drawText(
    sanitizeForFont(
      `Quy mô chuyên khảo gốc: ${doc.pages} trang A4 · ${doc.problemsCount} bài toán Olympic có lời giải · Cập nhật ${doc.updatedAt}`,
      fonts.mono
    ),
    {
      x: MARGIN_X + 14,
      y: 88,
      size: 8.5,
      font: fonts.mono,
      color: COLORS.inkSecondary,
    }
  );

  // =========================================================================
  // PAGE 2: TABLE OF CONTENTS & SPECIFICATIONS
  // =========================================================================
  const tocPage = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
  drawPageChrome(tocPage, fonts, doc, 'MỤC LỤC CHUYÊN KHẢO', 2, totalLabel, isPreview);

  let tocY = A4_HEIGHT - 84;
  tocPage.drawText(sanitizeForFont('Mục lục & Cấu trúc Chuyên khảo', fonts.serifBold), {
    x: MARGIN_X,
    y: tocY,
    size: 18,
    font: fonts.serifBold,
    color: COLORS.inkPrimary,
  });
  tocY -= 20;
  tocPage.drawText(
    sanitizeForFont(
      `${doc.chapters.length} chương chuyên sâu · ${doc.pages} trang A4 · ${doc.problemsCount} bài toán Olympic`,
      fonts.mono
    ),
    {
      x: MARGIN_X,
      y: tocY,
      size: 9,
      font: fonts.mono,
      color: COLORS.indigo,
    }
  );

  tocY -= 26;
  doc.chapters.forEach((ch, idx) => {
    const targetPdfPage = chapterPages[idx] ?? 3 + idx;
    tocPage.drawRectangle({
      x: MARGIN_X,
      y: tocY - 76,
      width: CONTENT_WIDTH,
      height: 86,
      color: COLORS.warmBox,
      borderColor: COLORS.border,
      borderWidth: 0.75,
    });
    tocPage.drawRectangle({
      x: MARGIN_X,
      y: tocY - 76,
      width: 4,
      height: 86,
      color: COLORS.indigo,
    });

    tocPage.drawText(
      sanitizeForFont(`${ch.number.toUpperCase()} · ${ch.pageRange}`, fonts.mono),
      {
        x: MARGIN_X + 14,
        y: tocY - 6,
        size: 8.5,
        font: fonts.mono,
        color: COLORS.indigo,
      }
    );

    const pdfPgLabel = sanitizeForFont(`PDF Tr. ${targetPdfPage}`, fonts.mono);
    const pdfPgW = fonts.mono.widthOfTextAtSize(pdfPgLabel, 8.5);
    tocPage.drawText(pdfPgLabel, {
      x: A4_WIDTH - MARGIN_X - 12 - pdfPgW,
      y: tocY - 6,
      size: 8.5,
      font: fonts.mono,
      color: COLORS.amber,
    });

    const chTitleLines = wrapText(ch.title, fonts.serifBold, 11.5, CONTENT_WIDTH - 28);
    drawWrappedLines(
      tocPage,
      chTitleLines.slice(0, 1),
      MARGIN_X + 14,
      tocY - 24,
      fonts.serifBold,
      11.5,
      15,
      COLORS.inkPrimary
    );

    const chSummaryLines = wrapText(ch.summary, fonts.sans, 8.8, CONTENT_WIDTH - 28);
    drawWrappedLines(
      tocPage,
      chSummaryLines.slice(0, 2),
      MARGIN_X + 14,
      tocY - 42,
      fonts.sans,
      8.8,
      12.5,
      COLORS.inkSecondary
    );

    tocY -= 100;
  });

  // =========================================================================
  // CHAPTER CONTENT PAGES
  // =========================================================================
  let currentPdfPage = 3;

  for (let idx = 0; idx < chaptersCount; idx++) {
    const ch = doc.chapters[idx];
    const pgData = doc.previewPages[idx] || doc.previewPages[0];
    if (!pgData) continue;

    // --- Page A of Chapter: Theory, Theorem & Proof ---
    const pageA = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
    drawPageChrome(
      pageA,
      fonts,
      doc,
      pgData.headerTitle || `${ch?.number ?? `CHƯƠNG ${idx + 1}`}`,
      currentPdfPage,
      totalLabel,
      isPreview
    );
    currentPdfPage++;

    let py = A4_HEIGHT - 82;

    if (ch) {
      pageA.drawText(sanitizeForFont(`${ch.number.toUpperCase()} · ${ch.pageRange}`, fonts.mono), {
        x: MARGIN_X,
        y: py,
        size: 8.5,
        font: fonts.mono,
        color: COLORS.indigo,
      });
      py -= 18;
      const chHeaderLines = wrapText(ch.title, fonts.serifBold, 14, CONTENT_WIDTH);
      py = drawWrappedLines(pageA, chHeaderLines, MARGIN_X, py, fonts.serifBold, 14, 19, COLORS.inkPrimary);
      py -= 6;
    }

    const secLines = wrapText(pgData.sectionHeading, fonts.sansBold, 11, CONTENT_WIDTH);
    py = drawWrappedLines(pageA, secLines, MARGIN_X, py, fonts.sansBold, 11, 15, COLORS.navy);
    py -= 10;

    // Theorem Box
    const thmTextLines = wrapText(pgData.theoremStatement, fonts.serif, 10.5, CONTENT_WIDTH - 28);
    const thmBoxH = 34 + thmTextLines.length * 15;
    pageA.drawRectangle({
      x: MARGIN_X,
      y: py - thmBoxH + 14,
      width: CONTENT_WIDTH,
      height: thmBoxH,
      color: COLORS.warmBox,
      borderColor: COLORS.indigo,
      borderWidth: 0.75,
    });
    pageA.drawRectangle({
      x: MARGIN_X,
      y: py - thmBoxH + 14,
      width: 4,
      height: thmBoxH,
      color: COLORS.indigo,
    });
    pageA.drawText(sanitizeForFont(pgData.theoremTitle.toUpperCase(), fonts.mono), {
      x: MARGIN_X + 14,
      y: py - 2,
      size: 8.5,
      font: fonts.mono,
      color: COLORS.indigo,
    });
    drawWrappedLines(
      pageA,
      thmTextLines,
      MARGIN_X + 14,
      py - 20,
      fonts.serif,
      10.5,
      15,
      COLORS.inkPrimary
    );
    py -= thmBoxH + 10;

    // Proof & Derivation
    pageA.drawText(sanitizeForFont('CHỨNG MINH & PHÂN TÍCH KỸ THUẬT:', fonts.mono), {
      x: MARGIN_X,
      y: py,
      size: 8.5,
      font: fonts.mono,
      color: COLORS.inkMuted,
    });
    py -= 16;
    const proofLines = wrapText(`${pgData.proofOrDerivation} ■`, fonts.sans, 10, CONTENT_WIDTH);
    py = drawWrappedLines(pageA, proofLines, MARGIN_X, py, fonts.sans, 10, 15, COLORS.inkPrimary);
    py -= 14;

    // Optional LaTeX Block (strictly gated behind ENABLE_LATEX_SALES)
    if (ENABLE_LATEX_SALES && pgData.latexSnippet) {
      const codeLines = wrapText(pgData.latexSnippet, fonts.mono, 8.5, CONTENT_WIDTH - 24).slice(0, 6);
      const codeH = 26 + codeLines.length * 12;
      if (py - codeH > 190) {
        pageA.drawRectangle({
          x: MARGIN_X,
          y: py - codeH + 12,
          width: CONTENT_WIDTH,
          height: codeH,
          color: COLORS.darkCodeBg,
        });
        pageA.drawText(sanitizeForFont('TRÍCH ĐOẠN MÃ NGUỒN LATEX (MASTER)', fonts.mono), {
          x: MARGIN_X + 12,
          y: py - 2,
          size: 7.5,
          font: fonts.mono,
          color: rgb(0.7, 0.75, 0.85),
        });
        drawWrappedLines(
          pageA,
          codeLines,
          MARGIN_X + 12,
          py - 18,
          fonts.mono,
          8.5,
          12,
          COLORS.darkCodeText
        );
        py -= codeH + 12;
      }
    }

    // Preview mode puts Olympiad Problem on the same page; Full mode puts deep problem workshop on Page B
    if (isPreview) {
      const probLines = wrapText(pgData.olympiadProblem.statement, fonts.sans, 9.8, CONTENT_WIDTH - 28);
      const hintLines = wrapText(`Gợi ý tư duy: ${pgData.olympiadProblem.hint}`, fonts.sans, 9, CONTENT_WIDTH - 28);
      const probH = 38 + probLines.length * 14 + hintLines.length * 13;
      if (py - probH > 62) {
        pageA.drawRectangle({
          x: MARGIN_X,
          y: py - probH + 14,
          width: CONTENT_WIDTH,
          height: probH,
          color: COLORS.amberSoft,
          borderColor: COLORS.amber,
          borderWidth: 0.75,
        });
        pageA.drawText(
          sanitizeForFont(
            `BÀI TOÁN OLYMPIC TRỌNG TÂM · ${pgData.olympiadProblem.source}`,
            fonts.mono
          ),
          {
            x: MARGIN_X + 14,
            y: py - 2,
            size: 8.5,
            font: fonts.mono,
            color: COLORS.amber,
          }
        );
        let pInnerY = drawWrappedLines(
          pageA,
          probLines,
          MARGIN_X + 14,
          py - 20,
          fonts.sans,
          9.8,
          14,
          COLORS.inkPrimary
        );
        pInnerY -= 4;
        drawWrappedLines(
          pageA,
          hintLines,
          MARGIN_X + 14,
          pInnerY,
          fonts.sans,
          9,
          13,
          COLORS.inkSecondary
        );
      }
    } else {
      // Full edition Page A ends with Chapter Summary & Key Theorems Checklist
      if (ch && py > 185) {
        const sumLines = wrapText(ch.summary, fonts.sans, 9.5, CONTENT_WIDTH - 24);
        const boxH = 44 + sumLines.length * 14 + ch.keyTheorems.length * 14;
        if (py - boxH > 65) {
          pageA.drawRectangle({
            x: MARGIN_X,
            y: py - boxH + 14,
            width: CONTENT_WIDTH,
            height: boxH,
            color: rgb(0.955, 0.965, 0.995),
            borderColor: COLORS.border,
            borderWidth: 0.75,
          });
          pageA.drawText(sanitizeForFont('TÓM TẮT NỘI DUNG & HỆ THỐNG ĐỊNH LÝ CHƯƠNG', fonts.mono), {
            x: MARGIN_X + 14,
            y: py - 2,
            size: 8.5,
            font: fonts.mono,
            color: COLORS.indigo,
          });
          let innerY = drawWrappedLines(
            pageA,
            sumLines,
            MARGIN_X + 14,
            py - 20,
            fonts.sans,
            9.5,
            14,
            COLORS.inkSecondary
          );
          innerY -= 4;
          for (const kThm of ch.keyTheorems) {
            const kLines = wrapText(`✓ ${kThm}`, fonts.sansBold, 9, CONTENT_WIDTH - 28);
            innerY = drawWrappedLines(
              pageA,
              kLines.slice(0, 1),
              MARGIN_X + 14,
              innerY,
              fonts.sansBold,
              9,
              14,
              COLORS.inkPrimary
            );
          }
        }
      }

      // --- Page B of Chapter (Full Edition Only): Problem Workshop & Proof Guide ---
      const pageB = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
      drawPageChrome(
        pageB,
        fonts,
        doc,
        `${ch ? ch.number.toUpperCase() : `CHƯƠNG ${idx + 1}`} · BÀI TOÁN & LỜI GIẢI`,
        currentPdfPage,
        totalLabel,
        false
      );
      currentPdfPage++;

      let by = A4_HEIGHT - 84;
      pageB.drawText(
        sanitizeForFont(
          `CHUYÊN ĐỀ THỰC HÀNH · ${ch ? ch.number.toUpperCase() : `CHƯƠNG ${idx + 1}`}`,
          fonts.mono
        ),
        {
          x: MARGIN_X,
          y: by,
          size: 8.5,
          font: fonts.mono,
          color: COLORS.amber,
        }
      );
      by -= 22;
      pageB.drawText(
        sanitizeForFont(`Bài toán Olympic Trọng tâm: ${pgData.olympiadProblem.source}`, fonts.serifBold),
        {
          x: MARGIN_X,
          y: by,
          size: 14,
          font: fonts.serifBold,
          color: COLORS.inkPrimary,
        }
      );
      by -= 22;

      const stmtLines = wrapText(pgData.olympiadProblem.statement, fonts.serif, 11, CONTENT_WIDTH - 28);
      const stmtH = 26 + stmtLines.length * 16;
      pageB.drawRectangle({
        x: MARGIN_X,
        y: by - stmtH + 14,
        width: CONTENT_WIDTH,
        height: stmtH,
        color: COLORS.amberSoft,
        borderColor: COLORS.amber,
        borderWidth: 1,
      });
      drawWrappedLines(
        pageB,
        stmtLines,
        MARGIN_X + 14,
        by - 6,
        fonts.serif,
        11,
        16,
        COLORS.inkPrimary
      );
      by -= stmtH + 18;

      pageB.drawText(sanitizeForFont('ĐỊNH HƯỚNG TƯ DUY & PHƯƠNG PHÁP TIẾP CẬN', fonts.mono), {
        x: MARGIN_X,
        y: by,
        size: 9,
        font: fonts.mono,
        color: COLORS.indigo,
      });
      by -= 18;
      const guideLines = wrapText(pgData.olympiadProblem.hint, fonts.sans, 10.5, CONTENT_WIDTH);
      by = drawWrappedLines(pageB, guideLines, MARGIN_X, by, fonts.sans, 10.5, 16, COLORS.inkPrimary);
      by -= 16;

      pageB.drawText(sanitizeForFont('PHÂN TÍCH CẤU TRÚC CHỨNG MINH & LƯU Ý PHÒNG THI', fonts.mono), {
        x: MARGIN_X,
        y: by,
        size: 9,
        font: fonts.mono,
        color: COLORS.inkMuted,
      });
      by -= 18;

      const checklistItems = [
        `1. Kiểm tra điều kiện biên và trường hợp suy biến trước khi áp dụng ${
          ch?.keyTheorems[0] || doc.keyTheorems[0] || 'định lý chính'
        }.`,
        `2. Thiết lập đại lượng bất biến / đánh giá trung gian dựa trên: ${pgData.theoremTitle}.`,
        `3. Đối chiếu cấu trúc đồng dư hoặc cận cực trị để khép kín phép chứng minh.`,
        `4. Tài liệu tham chiếu gốc: ${ch ? ch.pageRange : `Trang ${pgData.pageNumber}`} (${doc.code}).`,
      ];
      for (const item of checklistItems) {
        const itemLines = wrapText(item, fonts.sans, 9.8, CONTENT_WIDTH);
        by = drawWrappedLines(pageB, itemLines, MARGIN_X, by, fonts.sans, 9.8, 15, COLORS.inkSecondary);
        by -= 8;
      }
    }
  }

  // =========================================================================
  // FINAL PAGE: CALL TO ACTION (PREVIEW) OR COLOPHON / INDEX (FULL)
  // =========================================================================
  const finalPage = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
  drawPageChrome(
    finalPage,
    fonts,
    doc,
    isPreview ? 'KẾT THÚC BẢN ĐỌC THỬ' : 'CHỈ MỤC ĐỊNH LÝ & BẢN QUYỀN',
    currentPdfPage,
    totalLabel,
    isPreview
  );

  let fy = A4_HEIGHT - 120;
  finalPage.drawText(
    sanitizeForFont(
      isPreview
        ? 'Kết thúc 5 trang đọc thử Chuyên khảo'
        : 'Chỉ mục Thuật ngữ & Thông tin Ấn bản',
      fonts.serifBold
    ),
    {
      x: MARGIN_X,
      y: fy,
      size: 18,
      font: fonts.serifBold,
      color: COLORS.inkPrimary,
    }
  );
  fy -= 28;

  const finalBody = isPreview
    ? `Bạn vừa xem qua trích đoạn đọc thử gồm bìa, mục lục đầy đủ và 5 trang trọng tâm của chuyên khảo "${doc.title}" (${doc.code}). Phiên bản đầy đủ gồm ${doc.pages} trang A4 PDF Vector sắc nét và ${doc.problemsCount} bài toán Olympic kèm lời giải chi tiết sẽ được mở khóa ngay trong Thư viện cá nhân sau khi sở hữu.`
    : `Ấn bản "${doc.title}" (${doc.code}) được phát hành bởi Euleria Press dành riêng cho độc giả sở hữu hợp lệ. Toàn bộ hệ thống định lý, chứng minh và ${doc.problemsCount} bài toán Olympic đều được rà soát chuẩn xác cho kỳ thi VMO / IMO.`;

  const finalLines = wrapText(finalBody, fonts.sans, 10.5, CONTENT_WIDTH);
  fy = drawWrappedLines(finalPage, finalLines, MARGIN_X, fy, fonts.sans, 10.5, 16, COLORS.inkSecondary);
  fy -= 22;

  finalPage.drawText(sanitizeForFont('DANH MỤC ĐỊNH LÝ CỐT LÕI TRONG ẤN PHẨM', fonts.mono), {
    x: MARGIN_X,
    y: fy,
    size: 9,
    font: fonts.mono,
    color: COLORS.indigo,
  });
  fy -= 18;
  for (const thm of doc.keyTheorems) {
    const tLines = wrapText(`• ${thm}`, fonts.sans, 10, CONTENT_WIDTH);
    fy = drawWrappedLines(finalPage, tLines, MARGIN_X + 8, fy, fonts.sans, 10, 15, COLORS.inkPrimary);
    fy -= 4;
  }

  const pdfBytes = await pdfDoc.save();
  return {
    pdfBytes,
    chapterPages,
    totalPages,
  };
}
