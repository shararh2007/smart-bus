import React from 'react';
import { Bus, Navigation, Gauge, ArrowRight, Route as RouteIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { formatCoordinates, formatSpeed } from '../utils/formatters';

export default function BusCard({ bus }) {
  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.85rem',
        transition: 'var(--transition-normal)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(99, 102, 241, 0.2))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-cyan)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
            }}
          >
            <Bus size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', margin: 0 }}>
              {bus.busNumber}
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.1rem 0 0 0' }}>
              {bus.registrationNumber}
            </p>
          </div>
        </div>

        <StatusBadge status={bus.status} pulse={bus.status === 'ACTIVE'} />
      </div>

      {bus.assignedRouteNumber && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.45rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
          }}
        >
          <RouteIcon size={14} style={{ color: 'var(--accent-indigo)' }} />
          <span>
            Route: <strong style={{ color: 'var(--text-primary)' }}>{bus.assignedRouteNumber}</strong>
            {bus.assignedRouteName && ` - ${bus.assignedRouteName}`}
          </span>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '0.4rem',
          fontSize: '0.775rem',
          color: 'var(--text-muted)',
          background: 'rgba(15, 23, 42, 0.5)',
          padding: '0.65rem 0.85rem',
          borderRadius: 'var(--radius-sm)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Navigation size={13} style={{ color: 'var(--accent-amber)' }} />
          <span>
            GPS: <span style={{ color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{formatCoordinates(bus.currentLatitude, bus.currentLongitude)}</span>
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.25rem' }}>
        <Link
          to={`/buses/${bus.id}`}
          className="btn-primary"
          style={{
            padding: '0.45rem 0.85rem',
            fontSize: '0.825rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
          }}
        >
          <span>Live Location</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
