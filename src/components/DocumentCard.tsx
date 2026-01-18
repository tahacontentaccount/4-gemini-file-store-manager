import React from 'react';
import { Document } from '../types';

interface DocumentCardProps {
  document: Document;
  onDelete: (document: Document) => void;
  isDeleting?: boolean;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document, onDelete, isDeleting }) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete "${document.displayName || document.name}"?`)) {
      onDelete(document);
    }
  };

  const displayName = document.displayName || document.name || 'Unnamed Document';
  const mimeType = document.mimeType || 'Unknown';
  
  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return '';
    }
  };

  // Get file icon based on mime type
  const getFileIcon = (mime: string) => {
    if (mime.includes('pdf')) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      );
    }
    if (mime.includes('text') || mime.includes('plain')) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    }
    if (mime.includes('image')) {
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      );
    }
    return (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    );
  };

  const getIconColor = (mime: string) => {
    if (mime.includes('pdf')) return 'text-red-400 bg-red-500/20';
    if (mime.includes('text') || mime.includes('plain')) return 'text-blue-400 bg-blue-500/20';
    if (mime.includes('image')) return 'text-green-400 bg-green-500/20';
    return 'text-purple-400 bg-purple-500/20';
  };

  const getFileExtension = (name: string) => {
    const parts = name.split('.');
    if (parts.length > 1) {
      return parts.pop()?.toUpperCase() || '';
    }
    return '';
  };

  return (
    <div className="group glass rounded-xl p-4 transition-all duration-300 hover:bg-white/[0.08] hover:border-white/20">
      <div className="flex items-center gap-4">
        {/* File Icon */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getIconColor(mimeType)}`}>
          {getFileIcon(mimeType)}
        </div>

        {/* File Info */}
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-medium truncate mb-1">{displayName}</h4>
          <div className="flex items-center gap-3 text-sm text-white/40">
            {getFileExtension(displayName) && (
              <span className="px-2 py-0.5 rounded bg-white/5 text-xs font-medium">
                {getFileExtension(displayName)}
              </span>
            )}
            {document.createTime && (
              <span>{formatDate(document.createTime)}</span>
            )}
          </div>
        </div>

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="p-2 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all duration-200 disabled:opacity-50"
          title="Delete document"
        >
          {isDeleting ? (
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};
