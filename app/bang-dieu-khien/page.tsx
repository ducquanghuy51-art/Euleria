import type { Metadata } from 'next';
import { AnalyticsPageClient } from '@/components/pages/AnalyticsPageClient';

export const metadata: Metadata = {
  title: 'Tiến độ Học tập & Thống kê Học thuật — Euleria Press',
  description:
    'Thống kê số trang nghiên cứu, số bài toán VMO/IMO đã giải và tiến độ hoàn thiện các lộ trình chuyên khảo.',
};

export default function BangDieuKhienPage() {
  return <AnalyticsPageClient />;
}
