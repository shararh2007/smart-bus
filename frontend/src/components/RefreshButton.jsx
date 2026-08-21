import React from 'react';
import { RefreshCw } from 'lucide-react';

export default function RefreshButton({ onRefresh, loading = false, lastUpdated = null, countdown = null }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      {lastUpdated && (
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Last updated: <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{lastUpdated}</span>
          {countdown !== null && countdown > 0 && (
            <span style={{ marginLeft: '0.35rem', opacity: 0.7 }}>({countdown}s)</span>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={onRefresh}
        disabled={loading}
        className="btn-secondary"
        style={{
          padding: '0.45rem 0.85rem',
          fontSize: '0.825rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.45rem',
        }}
        title="Refresh live data"
      >
        <RefreshCw
          size={14}
          style={{
            animation: loading ? 'spin 1s linear infinite' : 'none',
            color: 'var(--accent-cyan)',
          }}
        />
        <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
      </button>
    </div>
  );
}
