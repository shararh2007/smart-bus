import React from 'react';
import { Clock, Bus, Navigation, MapPin, Gauge, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { formatTime, formatCoordinates, formatSpeed } from '../utils/formatters';

export default function ArrivalCard({ arrival }) {
  const isArrivingSoon = arrival.estimatedArrivalMinutes !== null && arrival.estimatedArrivalMinutes <= 5;
  const isAtStop = arrival.estimatedArrivalMinutes === 0;

  return (
    <div
      className="glass-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        borderLeft: isArrivingSoon ? '4px solid var(--accent-cyan)' : '1px solid rgba(255, 255, 255, 0.08)',
        transition: 'var(--transition-normal)',
      }}
    >
      {/* Top row: Route, Destination & Status Badge */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span
            style={{
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(139, 92, 246, 0.25))',
              color: 'var(--accent-indigo)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              padding: '0.35rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 800,
              fontSize: '0.9rem',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.03em',
            }}
          >
            {arrival.routeNumber || 'BUS'}
          </span>
          <div>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', margin: 0 }}>
              {arrival.routeName || 'Active Transit Line'}
            </h3>
            {arrival.destination && (
              <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0' }}>
                Towards: <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{arrival.destination}</span>
              </p>
            )}
          </div>
        </div>

        <StatusBadge status={arrival.status || arrival.busStatus} pulse={isArrivingSoon} />
      </div>

      {/* Hero ETA Display */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '0.75rem',
          background: 'rgba(15, 23, 42, 0.65)',
          borderRadius: 'var(--radius-md)',
          padding: '0.85rem 1rem',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        {/* Estimated Minutes */}
        <div style={{ textAlign: 'center', padding: '0.25rem' }}>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>
            Estimated Arrival
          </div>
          <div
            style={{
              fontSize: '1.4rem',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              color: isAtStop ? 'var(--accent-emerald)' : isArrivingSoon ? 'var(--accent-cyan)' : 'var(--text-primary)',
            }}
          >
            {arrival.estimatedArrivalMinutes !== null && arrival.estimatedArrivalMinutes !== undefined ? (
              isAtStop ? 'At Stop' : `${arrival.estimatedArrivalMinutes} min`
            ) : (
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Unavailable</span>
            )}
          </div>
          {arrival.estimatedArrivalTime && (
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', marginTop: '0.1rem' }}>
              ETA: {arrival.estimatedArrivalTime}
            </div>
          )}
        </div>

        {/* Distance */}
        <div style={{ textAlign: 'center', padding: '0.25rem', borderLeft: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>
            Distance
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
            {arrival.distanceKm !== null && arrival.distanceKm !== undefined ? (
              `${arrival.distanceKm} km`
            ) : (
              '--'
            )}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
            From Stop
          </div>
        </div>

        {/* Scheduled Time */}
        <div style={{ textAlign: 'center', padding: '0.25rem', borderLeft: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>
            Scheduled
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
            {arrival.scheduledArrivalTime ? formatTime(arrival.scheduledArrivalTime) : '--:--'}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
            Timetable
          </div>
        </div>
      </div>

      {/* Telemetry info row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.5rem',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Bus size={14} style={{ color: 'var(--accent-cyan)' }} />
          <span>
            Bus: <strong style={{ color: 'var(--text-primary)' }}>{arrival.busNumber}</strong>
            {arrival.registrationNumber && (
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.3rem' }}>({arrival.registrationNumber})</span>
            )}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', justifyContent: 'flex-end' }}>
          <Gauge size={14} style={{ color: 'var(--accent-emerald)' }} />
          <span>Speed: <strong style={{ color: 'var(--text-primary)' }}>{formatSpeed(arrival.currentSpeed || arrival.speedKmh)}</strong></span>
        </div>

        {arrival.currentLatitude && arrival.currentLongitude && (
          <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)' }}>
            <Navigation size={13} style={{ color: 'var(--accent-amber)' }} />
            <span>Live GPS: <span style={{ color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{formatCoordinates(arrival.currentLatitude, arrival.currentLongitude)}</span></span>
          </div>
        )}
      </div>

      {/* Footer: status message & link to bus details */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '0.5rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          fontSize: '0.8rem',
        }}
      >
        <span style={{ color: isArrivingSoon ? 'var(--accent-emerald)' : 'var(--text-muted)', fontWeight: 500 }}>
          {arrival.statusMessage || 'Live tracking active'}
        </span>

        {arrival.busId && (
          <Link
            to={`/buses/${arrival.busId}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
              color: 'var(--accent-cyan)',
              fontWeight: 600,
              fontSize: '0.8rem',
              textDecoration: 'none',
            }}
          >
            <span>Track Bus</span>
            <ArrowRight size={13} />
          </Link>
        )}
      </div>
    </div>
  );
}
