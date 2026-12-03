import {
  INITIAL_LIBRARY,
  VISIBLE_ACADEMIC_DOCUMENTS,
  VISIBLE_LEARNING_PATH_SERIES,
} from '@/data/documents';
import { StorefrontApp } from '@/components/StorefrontApp';

export default function HomePage() {
  return (
    <StorefrontApp
      documents={VISIBLE_ACADEMIC_DOCUMENTS}
      seriesList={VISIBLE_LEARNING_PATH_SERIES}
      initialLibrary={INITIAL_LIBRARY}
    />
  );
}
