import React from 'react';
import { MapPin, ArrowRight, Navigation, Route as RouteIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCoordinates } from '../utils/formatters';

export default function StopCard({ stop }) {
  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '1rem',
        transition: 'var(--transition-normal)',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', marginBottom: '0.5rem' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(56, 189, 248, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-cyan)',
              flexShrink: 0,
              marginTop: '0.1rem',
            }}
          >
            <MapPin size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', margin: 0 }}>
              {stop.stopName}
            </h3>
            {stop.address && (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0', lineHeight: 1.4 }}>
                {stop.address}
              </p>
            )}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.775rem',
            color: 'var(--text-muted)',
            padding: '0.45rem 0.65rem',
            borderRadius: 'var(--radius-sm)',
            background: 'rgba(15, 23, 42, 0.5)',
            marginTop: '0.5rem',
          }}
        >
          <Navigation size={12} style={{ color: 'var(--accent-amber)' }} />
          <span>GPS: <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{formatCoordinates(stop.latitude, stop.longitude)}</span></span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
        <Link
          to={`/stops/${stop.id}`}
          className="btn-primary"
          style={{
            flex: 1,
            padding: '0.5rem 0.75rem',
            fontSize: '0.825rem',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
          }}
        >
          <span>View Arrivals</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
