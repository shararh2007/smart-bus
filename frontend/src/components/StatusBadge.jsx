import React from 'react';

export default function StatusBadge({ status, pulse = false }) {
  const normalized = status ? status.toUpperCase() : 'UNKNOWN';

  const getStyle = () => {
    switch (normalized) {
      case 'ARRIVING':
        return {
          bg: 'rgba(16, 185, 129, 0.2)',
          border: 'rgba(16, 185, 129, 0.4)',
          color: '#34d399',
          dot: '#10b981',
          label: 'Arriving Now',
          shouldPulse: true,
        };
      case 'APPROACHING':
        return {
          bg: 'rgba(56, 189, 248, 0.2)',
          border: 'rgba(56, 189, 248, 0.4)',
          color: '#38bdf8',
          dot: '#0ea5e9',
          label: 'Approaching',
          shouldPulse: true,
        };
      case 'ON_TIME':
        return {
          bg: 'rgba(34, 197, 94, 0.15)',
          border: 'rgba(34, 197, 94, 0.3)',
          color: '#4ade80',
          dot: '#22c55e',
          label: 'On Time',
          shouldPulse: false,
        };
      case 'DELAYED':
        return {
          bg: 'rgba(245, 158, 11, 0.2)',
          border: 'rgba(245, 158, 11, 0.4)',
          color: '#fbbf24',
          dot: '#f59e0b',
          label: 'Delayed',
          shouldPulse: false,
        };
      case 'ACTIVE':
        return {
          bg: 'rgba(16, 185, 129, 0.15)',
          border: 'rgba(16, 185, 129, 0.3)',
          color: '#34d399',
          dot: '#10b981',
          label: 'Active',
          shouldPulse: pulse,
        };
      case 'MAINTENANCE':
        return {
          bg: 'rgba(245, 158, 11, 0.15)',
          border: 'rgba(245, 158, 11, 0.3)',
          color: '#fbbf24',
          dot: '#f59e0b',
          label: 'Maintenance',
          shouldPulse: false,
        };
      case 'INACTIVE':
        return {
          bg: 'rgba(239, 68, 68, 0.15)',
          border: 'rgba(239, 68, 68, 0.3)',
          color: '#f87171',
          dot: '#ef4444',
          label: 'Inactive',
          shouldPulse: false,
        };
      case 'NOT_AVAILABLE':
      default:
        return {
          bg: 'rgba(148, 163, 184, 0.15)',
          border: 'rgba(148, 163, 184, 0.3)',
          color: '#cbd5e1',
          dot: '#94a3b8',
          label: normalized === 'NOT_AVAILABLE' ? 'Unavailable' : normalized,
          shouldPulse: false,
        };
    }
  };

  const config = getStyle();

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        padding: '0.2rem 0.55rem',
        borderRadius: 'var(--radius-full)',
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
        background: config.bg,
        border: `1px solid ${config.border}`,
        color: config.color,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: config.dot,
          animation: (config.shouldPulse || pulse) ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none',
        }}
      />
      <span>{config.label}</span>
    </span>
  );
}
