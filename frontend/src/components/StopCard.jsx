import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Clock, Navigation } from 'lucide-react';
import { formatCoordinates } from '../utils/formatters';

export default function StopCard({ stop }) {
  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(16, 185, 129, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--accent-emerald)',
          flexShrink: 0
        }}>
          <MapPin size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
            {stop.stopName}
          </h3>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
            {stop.address || 'Central Transit Corridor'}
          </p>
        </div>
      </div>

      <div style={{
        background: 'rgba(15, 23, 42, 0.6)',
        borderRadius: 'var(--radius-md)',
        padding: '0.75rem 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.825rem'
      }}>
        <span style={{ color: 'var(--text-muted)' }}>GPS: {formatCoordinates(stop.latitude, stop.longitude)}</span>
        {stop.routesPassingCount != null && (
          <span style={{
            background: 'rgba(56, 189, 248, 0.15)',
            color: 'var(--accent-cyan)',
            padding: '0.2rem 0.5rem',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 600
          }}>
            {stop.routesPassingCount} {stop.routesPassingCount === 1 ? 'Route' : 'Routes'}
          </span>
        )}
      </div>

      <Link
        to={`/arrivals?stopId=${stop.id}`}
        className="btn btn-primary btn-sm"
        style={{ width: '100%', marginTop: 'auto' }}
      >
        <Clock size={14} />
        View Live Arrivals
        <ArrowRight size={14} />
      </Link>
    </div>
  );
}
