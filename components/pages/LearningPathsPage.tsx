'use client';

import React from 'react';
import { useStore } from '../providers/StoreProvider';
import { LearningPathsHeader } from '../paths/LearningPathsHeader';
import { LearningPathsBento } from '../LearningPathsBento';
import { LearningPathComparison } from '../paths/LearningPathComparison';

export const LearningPathsPage: React.FC = () => {
  const {
    seriesList,
    documents,
    library,
    user,
    isAuthLoading,
    signIn,
    openPreview,
    completeSeriesBundle,
  } = useStore();

  const isAuthenticated = Boolean(user);

  return (
    <>
      <LearningPathsHeader
        seriesList={seriesList}
        documents={documents}
        library={library}
        isAuthenticated={isAuthenticated}
        isAuthLoading={isAuthLoading}
        onSignIn={signIn}
      />

      <LearningPathsBento
        seriesList={seriesList}
        documents={documents}
        library={library}
        isAuthenticated={isAuthenticated}
        onSelectDocument={(doc, tab) => openPreview(doc, tab)}
        onCompleteSeriesBundle={completeSeriesBundle}
      />

      <LearningPathComparison
        seriesList={seriesList}
        documents={documents}
        library={library}
        isAuthenticated={isAuthenticated}
      />
    </>
  );
};
