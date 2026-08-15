import React from 'react';
import { Clock, Bus, Navigation, MapPin, Gauge } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatTime, formatCoordinates, formatSpeed } from '../utils/formatters';

export default function ArrivalCard({ arrival }) {
  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            padding: '0.6rem 0.85rem',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.15), rgba(59, 130, 246, 0.15))',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            color: 'var(--accent-cyan)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
              Scheduled
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
              {formatTime(arrival.scheduledArrivalTime)}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
              <span style={{
                background: 'rgba(99, 102, 241, 0.2)',
                color: 'var(--accent-indigo)',
                padding: '0.15rem 0.45rem',
                borderRadius: 'var(--radius-sm)',
                fontWeight: 700,
                fontSize: '0.8rem'
              }}>
                {arrival.routeNumber}
              </span>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>{arrival.routeName}</h3>
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              Towards: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{arrival.destination}</span>
            </p>
          </div>
        </div>

        <StatusBadge status={arrival.busStatus} pulse={arrival.busStatus === 'ACTIVE'} />
      </div>

      <div style={{
        background: 'rgba(15, 23, 42, 0.6)',
        borderRadius: 'var(--radius-md)',
        padding: '0.85rem 1rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '0.75rem',
        fontSize: '0.825rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
          <Bus size={15} style={{ color: 'var(--accent-cyan)' }} />
          <span>Vehicle: <strong style={{ color: 'var(--text-primary)' }}>{arrival.busNumber}</strong></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)' }}>
          <Gauge size={15} style={{ color: 'var(--accent-emerald)' }} />
          <span>Speed: <strong style={{ color: 'var(--text-primary)' }}>{formatSpeed(arrival.currentSpeed)}</strong></span>
        </div>

        <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
          <Navigation size={14} style={{ color: 'var(--accent-amber)' }} />
          <span>Live GPS: <span style={{ color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{formatCoordinates(arrival.currentLatitude, arrival.currentLongitude)}</span></span>
        </div>
      </div>

      {arrival.statusMessage && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.8rem',
          color: arrival.busStatus === 'ACTIVE' ? 'var(--accent-emerald)' : 'var(--accent-amber)',
          fontWeight: 500
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }}></span>
          <span>{arrival.statusMessage}</span>
        </div>
      )}
    </div>
  );
}
