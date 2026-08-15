import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function ErrorAlert({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="error-box">
      <AlertCircle size={20} style={{ flexShrink: 0 }} />
      <div style={{ flex: 1 }}>{message}</div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn btn-sm btn-secondary"
          style={{ marginLeft: '1rem', whiteSpace: 'nowrap' }}
        >
          Try Again
        </button>
      )}
    </div>
  );
}
