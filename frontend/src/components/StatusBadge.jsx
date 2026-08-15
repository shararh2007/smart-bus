import React from 'react';

export default function StatusBadge({ status, pulse = false }) {
  const normalized = (status || 'ACTIVE').toLowerCase();
  
  return (
    <span className={`status-badge ${normalized}`}>
      <span className={`status-dot ${pulse ? 'pulse-dot' : ''}`} />
      {status || 'ACTIVE'}
    </span>
  );
}
