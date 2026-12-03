import type { Metadata } from 'next';
import { LibraryPageClient } from '@/components/pages/LibraryPageClient';

export const metadata: Metadata = {
  title: 'Thư viện Cá nhân & Sổ tay Nghiên cứu — Euleria Press',
  description:
    'Quản lý chuyên khảo Toán Olympic đã sở hữu, theo dõi tiến độ đọc, ghi chú cá nhân và tải ấn phẩm PDF.',
};

export default function ThuVienPage() {
  return <LibraryPageClient />;
}
