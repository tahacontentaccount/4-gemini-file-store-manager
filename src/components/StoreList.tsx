import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { listStores, deleteStore } from '../services/api';
import { Store } from '../types';
import { StoreCard } from './StoreCard';
import { CreateStoreDialog } from './CreateStoreDialog';

export const StoreList: React.FC = () => {
  const { stores, setStores, setLoading, setError, setCurrentStore } = useApp();
  const navigate = useNavigate();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [deletingStoreId, setDeletingStoreId] = useState<string | null>(null);
  const loadingRef = useRef(false);

  useEffect(() => {
    if (!loadingRef.current) {
      loadStoresData();
    }
  }, []);

  const loadStoresData = async () => {
    if (loadingRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const storesList = await listStores();
      setStores(storesList);
    } catch (error: any) {
      setError(error.message || 'Failed to load stores');
      console.error('Error loading stores:', error);
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  };

  const handleStoreClick = (store: Store) => {
    setCurrentStore(store);
    const storeId = store.name?.includes('/') ? store.name.split('/').pop() : store.name;
    navigate(`/stores/${storeId}`);
  };

  const handleDeleteStore = async (store: Store) => {
    const storeId = store.name || '';
    setDeletingStoreId(storeId);

    try {
      await deleteStore(storeId);
      await loadStoresData();
    } catch (error: any) {
      setError(error.message || 'Failed to delete store');
      console.error('Error deleting store:', error);
    } finally {
      setDeletingStoreId(null);
    }
  };

  const handleStoreCreated = () => {
    loadStoresData();
    setIsCreateDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-mesh">
      {/* Floating Header */}
      <header className="sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="glass-strong rounded-2xl px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Logo */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-white">Gemini File Store</h1>
                <p className="text-xs text-white/50">Manage your AI knowledge bases</p>
              </div>
            </div>
            <button
              onClick={() => setIsCreateDialogOpen(true)}
              className="btn-primary flex items-center gap-2 text-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>New Store</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="py-12 animate-fade-in-up">
            <h2 className="text-5xl font-bold text-white mb-4 tracking-tight">
              Your Stores
            </h2>
            <p className="text-xl text-white/60 max-w-2xl">
              Create and manage file stores to power your AI applications with custom knowledge.
            </p>
          </div>

          {/* Stores Grid */}
          {stores.length === 0 ? (
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="glass rounded-3xl p-16 text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center animate-float">
                  <svg className="w-12 h-12 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3">No stores yet</h3>
                <p className="text-white/50 mb-8 max-w-md mx-auto">
                  Create your first file store to start building your AI-powered knowledge base.
                </p>
                <button
                  onClick={() => setIsCreateDialogOpen(true)}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Create Your First Store
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stores.map((store, index) => (
                <div
                  key={store.name}
                  className="opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${0.1 + index * 0.05}s`, animationFillMode: 'forwards' }}
                >
                  <StoreCard
                    store={store}
                    onClick={() => handleStoreClick(store)}
                    onDelete={handleDeleteStore}
                    isDeleting={deletingStoreId === store.name}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Stats Footer */}
          {stores.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/5 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm text-white/50">
                    {stores.length} {stores.length === 1 ? 'store' : 'stores'} active
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <CreateStoreDialog
        isOpen={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
        onStoreCreated={handleStoreCreated}
      />
    </div>
  );
};
