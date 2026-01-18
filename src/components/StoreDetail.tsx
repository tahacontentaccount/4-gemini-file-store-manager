import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { listDocuments, deleteDocument, listStores } from '../services/api';
import { Document } from '../types';
import { DocumentList } from './DocumentList';
import { UploadDialog } from './UploadDialog';

export const StoreDetail: React.FC = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const navigate = useNavigate();
  const { currentStore, stores, setCurrentStore, documents, setDocuments, setLoading, setError } = useApp();
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [deletingDocumentId, setDeletingDocumentId] = useState<string | null>(null);

  useEffect(() => {
    if (storeId) {
      if (!currentStore || !currentStore.name?.includes(storeId)) {
        const foundStore = stores.find(s => s.name?.includes(storeId));
        if (foundStore) {
          setCurrentStore(foundStore);
        } else if (stores.length === 0) {
          loadStoresAndFind();
        }
      }
      loadDocuments();
    }
  }, [storeId]);

  const loadStoresAndFind = async () => {
    try {
      const storesList = await listStores();
      const foundStore = storesList.find(s => s.name?.includes(storeId || ''));
      if (foundStore) {
        setCurrentStore(foundStore);
      }
    } catch (error) {
      console.error('Error loading stores:', error);
    }
  };

  const loadDocuments = async () => {
    if (!storeId) return;

    setLoading(true);
    setError(null);
    try {
      const docs = await listDocuments(storeId);
      setDocuments(docs);
    } catch (error: any) {
      setError(error.message || 'Failed to load documents');
      console.error('Error loading documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDocument = async (document: Document) => {
    if (!storeId) return;

    const docId = document.name || '';
    setDeletingDocumentId(docId);

    try {
      await deleteDocument(storeId, docId);
      await loadDocuments();
    } catch (error: any) {
      setError(error.message || 'Failed to delete document');
      console.error('Error deleting document:', error);
    } finally {
      setDeletingDocumentId(null);
    }
  };

  const handleUploadComplete = () => {
    loadDocuments();
  };

  const handleChatClick = () => {
    navigate(`/stores/${storeId}/chat`);
  };

  if (!storeId) {
    return null;
  }

  const displayName = currentStore?.displayName || currentStore?.name || 'Store';
  const fullStoreId = currentStore?.name || storeId;
  const docCount = documents.length;

  return (
    <div className="min-h-screen bg-gradient-mesh">
      {/* Floating Header */}
      <header className="sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="glass-strong rounded-2xl px-6 py-4 flex items-center justify-between">
            {/* Back Button & Title */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/stores')}
                className="p-2 rounded-xl hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-lg font-semibold text-white">{displayName}</h1>
                <p className="text-xs text-white/50">{docCount} {docCount === 1 ? 'document' : 'documents'}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleChatClick}
                className="btn-secondary flex items-center gap-2 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>Chat</span>
              </button>
              <button
                onClick={() => setIsUploadDialogOpen(true)}
                className="btn-primary flex items-center gap-2 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <span>Upload</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="py-12 animate-fade-in-up">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-5xl font-bold text-white mb-4 tracking-tight">
                  Documents
                </h2>
                <p className="text-xl text-white/60 max-w-2xl">
                  Upload files to train your AI on custom knowledge. Supported formats include PDF, TXT, and more.
                </p>
              </div>
            </div>
          </div>

          {/* Documents Grid */}
          <DocumentList
            documents={documents}
            onDeleteDocument={handleDeleteDocument}
            deletingDocumentId={deletingDocumentId}
            onUploadClick={() => setIsUploadDialogOpen(true)}
          />
        </div>
      </main>

      <UploadDialog
        isOpen={isUploadDialogOpen}
        onClose={() => setIsUploadDialogOpen(false)}
        storeId={fullStoreId}
        onUploadComplete={handleUploadComplete}
      />
    </div>
  );
};
