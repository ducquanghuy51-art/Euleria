'use client';

import React, { useMemo } from 'react';
import { useStore } from '../providers/StoreProvider';
import { HeroSection } from '../HeroSection';
import { LearningPathsStrip } from '../paths/LearningPathsStrip';
import { DocumentCatalog } from '../DocumentCatalog';

export const StorefrontHomePage: React.FC = () => {
  const {
    user,
    documents,
    seriesList,
    library,
    filters,
    filteredDocuments,
    openPreview,
    addToCart,
    completeSeriesBundle,
    updateFilters,
    resetFilters,
    navigateTo,
  } = useStore();

  const featuredDoc = documents.find((d) => d.id === 'doc-nt-04') || documents[0];
  const secondaryHeroDocs = useMemo(
    () => documents.filter((d) => d.id === 'doc-nt-03' || d.id === 'doc-geom-01'),
    [documents]
  );

  return (
    <>
      <HeroSection
        featuredDoc={featuredDoc}
        secondaryDocs={secondaryHeroDocs}
        documents={documents}
        seriesList={seriesList}
        onPreviewDocument={(doc) => openPreview(doc, 'preview')}
        onExploreCatalog={() => {
          document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <LearningPathsStrip
        seriesList={seriesList}
        documents={documents}
        library={library}
        isAuthenticated={Boolean(user)}
        onCompleteSeriesBundle={completeSeriesBundle}
      />

      <DocumentCatalog
        documents={filteredDocuments}
        totalCount={documents.length}
        filters={filters}
        isAuthenticated={Boolean(user)}
        onUpdateFilters={updateFilters}
        onResetFilters={resetFilters}
        library={library}
        onOpenPreview={(doc, tab) => openPreview(doc, tab)}
        onAddToCart={addToCart}
        onOpenInLibrary={() => navigateTo('/thu-vien')}
      />
    </>
  );
};
