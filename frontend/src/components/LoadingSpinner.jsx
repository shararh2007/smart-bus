import React from 'react';

export default function LoadingSpinner({ message = 'Loading transit information...' }) {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p style={{ fontWeight: 500 }}>{message}</p>
    </div>
  );
}
