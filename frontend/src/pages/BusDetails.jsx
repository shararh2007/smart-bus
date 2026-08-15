import React, { useState, useEffect } from 'react';
import { Bus, Navigation, RefreshCw, X, Clock, Gauge, MapPin } from 'lucide-react';
import { busService } from '../services/api';
import BusCard from '../components/BusCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import StatusBadge from '../components/StatusBadge';
import { formatCoordinates, formatSpeed } from '../utils/formatters';

export default function BusDetails() {
  const [buses, setBuses] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Selected bus modal for GPS tracking history
  const [selectedBus, setSelectedBus] = useState(null);
  const [trackingHistory, setTrackingHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const fetchBuses = async (status = '') => {
    try {
      setLoading(true);
      setError(null);
      const data = await busService.getAll(status);
      setBuses(data);
    } catch (err) {
      setError(err.message || 'Failed to load fleet vehicles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuses(statusFilter);
  }, [statusFilter]);

  const handleSelectBus = async (bus) => {
    setSelectedBus(bus);
    setLoadingHistory(true);
    try {
      const history = await busService.getTracking(bus.id);
      setTrackingHistory(history);
    } catch (err) {
      console.error('Error fetching tracking history:', err);
      setTrackingHistory([]);
    } finally {
      setLoadingHistory(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Fleet & Vehicle Details</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Real-time status monitoring, route assignments, and GPS telematics
          </p>
        </div>

        <button
          onClick={() => fetchBuses(statusFilter)}
          className="btn btn-secondary"
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? 'pulse-dot' : ''} />
          Refresh Fleet
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {[
          { label: 'All Fleet', value: '' },
          { label: 'Active', value: 'ACTIVE' },
          { label: 'Maintenance', value: 'MAINTENANCE' },
          { label: 'Inactive', value: 'INACTIVE' },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setStatusFilter(tab.value)}
            className={`btn btn-sm ${statusFilter === tab.value ? 'btn-primary' : 'btn-secondary'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && <ErrorAlert message={error} onRetry={() => fetchBuses(statusFilter)} />}

      {loading ? (
        <LoadingSpinner message="Retrieving vehicle telemetry..." />
      ) : buses.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <Bus size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No buses match filter</h3>
          <p style={{ color: 'var(--text-secondary)' }}>No vehicles found with status "{statusFilter || 'ANY'}".</p>
        </div>
      ) : (
        <div className="cards-grid">
          {buses.map((bus) => (
            <BusCard key={bus.id} bus={bus} onSelect={handleSelectBus} />
          ))}
        </div>
      )}

      {/* GPS Tracking History Modal */}
      {selectedBus && (
        <div className="modal-backdrop" onClick={() => setSelectedBus(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div className="brand-icon-wrapper">
                  <Navigation size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem' }}>{selectedBus.busNumber} GPS Log</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Reg: {selectedBus.registrationNumber}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedBus(null)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{
              background: 'rgba(15, 23, 42, 0.6)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              marginBottom: '1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Current Status</span>
                <StatusBadge status={selectedBus.status} />
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Last Reported GPS</span>
                <span style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
                  {formatCoordinates(selectedBus.currentLatitude, selectedBus.currentLongitude)}
                </span>
              </div>
            </div>

            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
              Recent GPS Breadcrumb History
            </h4>

            {loadingHistory ? (
              <LoadingSpinner message="Fetching breadcrumb coordinates..." />
            ) : trackingHistory.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', textAlign: 'center', padding: '1.5rem' }}>
                No breadcrumb tracking points recorded yet for this vehicle.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '260px', overflowY: 'auto' }}>
                {trackingHistory.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.65rem 0.85rem',
                      background: 'rgba(255, 255, 255, 0.02)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      fontSize: '0.825rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={14} style={{ color: 'var(--accent-cyan)' }} />
                      <span style={{ fontFamily: 'monospace' }}>
                        {formatCoordinates(item.latitude, item.longitude)}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>
                        {formatSpeed(item.speed)}
                      </span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                        {item.recordedAt ? new Date(item.recordedAt).toLocaleTimeString() : 'Recent'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setSelectedBus(null)}
              className="btn btn-secondary btn-sm"
              style={{ width: '100%', marginTop: '1.5rem' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
