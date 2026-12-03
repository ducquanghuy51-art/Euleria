import type { Metadata } from 'next';
import { LearningPathsPage } from '@/components/pages/LearningPathsPage';

export const metadata: Metadata = {
  title: 'Lộ trình Học thuật & Bộ sưu tập (-30%) — Euleria Press',
  description:
    'Theo dõi tiến độ sưu tầm chuyên đề Toán Olympic VMO/IMO và nhận ưu đãi hoàn thiện lộ trình lên tới 30%.',
};

export default function LoTrinhPage() {
  return <LearningPathsPage />;
}
