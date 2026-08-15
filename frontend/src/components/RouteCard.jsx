import React from 'react';
import { Route as RouteIcon, ArrowRight, Bus, MapPin } from 'lucide-react';

export default function RouteCard({ route, onSelect }) {
  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(99, 102, 241, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-indigo)'
          }}>
            <RouteIcon size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)' }}>{route.routeNumber}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{route.routeName}</p>
          </div>
        </div>
      </div>

      <div style={{
        background: 'rgba(15, 23, 42, 0.6)',
        borderRadius: 'var(--radius-md)',
        padding: '0.85rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
        fontSize: '0.875rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ color: 'var(--text-muted)', minWidth: '40px' }}>From:</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{route.startLocation}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <span style={{ color: 'var(--text-muted)', minWidth: '40px' }}>To:</span>
          <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{route.endLocation}</span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
        <span>{route.totalStops || 0} Designated Stops</span>
        <span>{route.activeBuses || 0} Active Fleet</span>
      </div>

      {onSelect && (
        <button
          onClick={() => onSelect(route)}
          className="btn btn-secondary btn-sm"
          style={{ width: '100%', marginTop: 'auto' }}
        >
          View Route Details & Stops
          <ArrowRight size={14} />
        </button>
      )}
    </div>
  );
}
