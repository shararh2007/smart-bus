import React from 'react';
import { Bus, MapPin, Navigation, Route as RouteIcon, Clock } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatCoordinates } from '../utils/formatters';

export default function BusCard({ bus, onSelect }) {
  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(56, 189, 248, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-cyan)'
          }}>
            <Bus size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)' }}>{bus.busNumber}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Reg: {bus.registrationNumber}</p>
          </div>
        </div>

        <StatusBadge status={bus.status} pulse={bus.status === 'ACTIVE'} />
      </div>

      <div style={{
        background: 'rgba(15, 23, 42, 0.6)',
        borderRadius: 'var(--radius-md)',
        padding: '0.85rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        fontSize: '0.875rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <RouteIcon size={16} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
          <span>
            {bus.assignedRouteNumber ? (
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                {bus.assignedRouteNumber} — {bus.assignedRouteName}
              </span>
            ) : (
              <span style={{ color: 'var(--text-muted)' }}>Unassigned Route</span>
            )}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
          <MapPin size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
          <span>Coordinates: <span style={{ color: 'var(--text-primary)', fontFamily: 'monospace' }}>{formatCoordinates(bus.currentLatitude, bus.currentLongitude)}</span></span>
        </div>
      </div>

      {onSelect && (
        <button
          onClick={() => onSelect(bus)}
          className="btn btn-secondary btn-sm"
          style={{ width: '100%', marginTop: 'auto' }}
        >
          <Navigation size={14} />
          View Live GPS & History
        </button>
      )}
    </div>
  );
}
