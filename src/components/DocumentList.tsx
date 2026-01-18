import React from 'react';
import { Document } from '../types';
import { DocumentCard } from './DocumentCard';

interface DocumentListProps {
  documents: Document[];
  onDeleteDocument: (document: Document) => void;
  deletingDocumentId?: string | null;
  onUploadClick?: () => void;
}

export const DocumentList: React.FC<DocumentListProps> = ({
  documents,
  onDeleteDocument,
  deletingDocumentId,
  onUploadClick,
}) => {
  if (documents.length === 0) {
    return (
      <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="glass rounded-3xl p-16 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center animate-float">
            <svg className="w-12 h-12 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-semibold text-white mb-3">No documents yet</h3>
          <p className="text-white/50 mb-8 max-w-md mx-auto">
            Upload your first document to start building your knowledge base.
          </p>
          {onUploadClick && (
            <button
              onClick={onUploadClick}
              className="btn-primary inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload Document
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {documents.map((document, index) => (
        <div
          key={document.name}
          className="opacity-0 animate-fade-in-up"
          style={{ animationDelay: `${0.1 + index * 0.03}s`, animationFillMode: 'forwards' }}
        >
          <DocumentCard
            document={document}
            onDelete={onDeleteDocument}
            isDeleting={deletingDocumentId === document.name}
          />
        </div>
      ))}
    </div>
  );
};
