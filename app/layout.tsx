import type { Metadata } from 'next';
import {
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import {
  INITIAL_LIBRARY,
  VISIBLE_ACADEMIC_DOCUMENTS,
  VISIBLE_LEARNING_PATH_SERIES,
} from '@/data/documents';
import { StoreProvider } from '@/components/providers/StoreProvider';
import { StorefrontShell } from '@/components/layout/StorefrontShell';
import './globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Euleria Press — Chuyên khảo Toán Olympic & Ấn phẩm Học thuật',
  description:
    'Nhà xuất bản số chuyên khảo Toán Olympic (VMO, IMO), Sách điện tử chuyên sâu và Ấn phẩm PDF chuẩn học thuật quốc tế.',
  openGraph: {
    title: 'Euleria Press — Chuyên khảo Toán Olympic & Ấn phẩm Học thuật',
    description:
      'Nhà xuất bản số chuyên khảo Toán Olympic (VMO, IMO), Sách điện tử chuyên sâu và Ấn phẩm PDF chuẩn học thuật quốc tế.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#FAF8F5] text-[#0F172A] dark:bg-[#090D16] dark:text-[#F8FAFC] antialiased selection:bg-indigo-600 selection:text-white transition-colors duration-200">
        <StoreProvider
          documents={VISIBLE_ACADEMIC_DOCUMENTS}
          seriesList={VISIBLE_LEARNING_PATH_SERIES}
          initialLibrary={INITIAL_LIBRARY}
        >
          <StorefrontShell>{children}</StorefrontShell>
        </StoreProvider>
      </body>
    </html>
  );
}
