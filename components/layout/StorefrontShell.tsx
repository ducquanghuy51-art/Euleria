'use client';

import React from 'react';
import { useStore } from '../providers/StoreProvider';
import { Navbar } from '../Navbar';
import { StorefrontFooter } from '../StorefrontFooter';
import { CommandModal } from '../CommandModal';
import { ProductPreviewModal } from '../ProductPreviewModal';
import { CartDrawerAndCheckout } from '../CartDrawerAndCheckout';
import { ErrorBoundary } from '../ErrorBoundary';

interface StorefrontShellProps {
  children: React.ReactNode;
}

export const StorefrontShell: React.FC<StorefrontShellProps> = ({ children }) => {
  const {
    documents,
    user,
    isAuthReady,
    isAuthLoading,
    library,
    libraryCount,
    cart,
    cartTotals,
    promoCode,
    isDark,
    isCommandOpen,
    isCartOpen,
    cartInitialStep,
    selectedDoc,
    previewModalTab,
    defaultPurchaseTier,
    signIn,
    signOut,
    toggleTheme,
    setPromoCode,
    openCommandBar,
    closeCommandBar,
    openCart,
    closeCart,
    openPreview,
    closePreview,
    addToCart,
    openCheckoutDirect,
    addFrequentlyBoughtTogether,
    updateCartItemTier,
    removeCartItem,
    completePurchase,
    applyQuickSearch,
    submitReview,
    updateLibraryProgress,
    navigateTo,
  } = useStore();

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar
        user={user}
        isAuthReady={isAuthReady}
        isAuthLoading={isAuthLoading}
        onSignIn={signIn}
        onSignOut={signOut}
        onOpenCommandBar={openCommandBar}
        onOpenCart={() => openCart('cart')}
        cartCount={cartTotals.itemCount}
        libraryCount={libraryCount}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <ErrorBoundary>{children}</ErrorBoundary>
      </main>

      <StorefrontFooter
        isAuthenticated={Boolean(user)}
        libraryCount={libraryCount}
        onOpenCommandBar={openCommandBar}
        onSignIn={signIn}
      />

      <CommandModal
        isOpen={isCommandOpen}
        onClose={closeCommandBar}
        documents={documents}
        library={library}
        onSelectDocument={(doc, tab) => openPreview(doc, tab)}
        onApplyQuickSearch={applyQuickSearch}
      />

      <ProductPreviewModal
        document={selectedDoc}
        initialTab={previewModalTab}
        allDocuments={documents}
        library={library}
        cart={cart}
        user={user}
        onSignIn={signIn}
        onSubmitReview={submitReview}
        onClose={closePreview}
        onAddToCart={addToCart}
        onAddFrequentlyBoughtTogether={addFrequentlyBoughtTogether}
        onOpenCheckoutDirect={openCheckoutDirect}
        onOpenLibrary={() => navigateTo('/thu-vien')}
        onUpdateProgress={updateLibraryProgress}
      />

      <CartDrawerAndCheckout
        isOpen={isCartOpen}
        initialStep={cartInitialStep}
        onClose={closeCart}
        cart={cart}
        documents={documents}
        library={library}
        isAuthenticated={Boolean(user)}
        isAuthLoading={isAuthLoading}
        onSignIn={signIn}
        promoCode={promoCode}
        onChangePromoCode={setPromoCode}
        onUpdateItemTier={updateCartItemTier}
        onRemoveItem={removeCartItem}
        onAddQuickUpsellDoc={(doc) => addToCart(doc, defaultPurchaseTier)}
        onCompletePurchase={(items) => completePurchase(items)}
        onNavigateToLibrary={() => navigateTo('/thu-vien')}
      />
    </div>
  );
};
