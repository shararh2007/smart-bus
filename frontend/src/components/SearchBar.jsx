import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search...', onClear, id = 'search-input' }) {
  return (
    <div style={{
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      width: '100%',
      maxWidth: '600px',
    }}>
      <Search
        size={18}
        style={{
          position: 'absolute',
          left: '1rem',
          color: 'var(--text-muted)',
          pointerEvents: 'none',
        }}
      />
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '0.85rem 2.75rem 0.85rem 2.85rem',
          borderRadius: 'var(--radius-full)',
          background: 'rgba(30, 41, 59, 0.7)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: 'var(--text-primary)',
          fontSize: '0.95rem',
          outline: 'none',
          transition: 'var(--transition-normal)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = 'var(--accent-cyan)';
          e.target.style.boxShadow = '0 0 0 3px rgba(56, 189, 248, 0.2), 0 8px 25px rgba(0,0,0,0.3)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
          e.target.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        }}
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            if (onClear) onClear();
            else onChange('');
          }}
          aria-label="Clear search"
          style={{
            position: 'absolute',
            right: '0.85rem',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: '0.25rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
