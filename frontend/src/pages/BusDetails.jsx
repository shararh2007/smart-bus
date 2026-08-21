import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Bus, Navigation, Gauge, Clock, ArrowLeft, Radio, MapPin, Route as RouteIcon, ShieldAlert, History } from 'lucide-react';
import { busService } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import RefreshButton from '../components/RefreshButton';
import { formatCoordinates, formatSpeed, formatTime } from '../utils/formatters';

const REFRESH_INTERVAL_SECONDS = 5;

export default function BusDetails() {
  const { id } = useParams();
  const [bus, setBus] = useState(null);
  const [location, setLocation] = useState(null);
  const [trackingHistory, setTrackingHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL_SECONDS);

  const timerRef = useRef(null);
  const countdownRef = useRef(null);

  useEffect(() => {
    fetchBusData(true);
  }, [id]);

  useEffect(() => {
    setCountdown(REFRESH_INTERVAL_SECONDS);

    countdownRef.current = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : REFRESH_INTERVAL_SECONDS));
    }, 1000);

    timerRef.current = setInterval(() => {
      fetchBusData(false);
    }, REFRESH_INTERVAL_SECONDS * 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [id]);

  const fetchBusData = async (isInitial = false) => {
    if (isInitial) setLoading(true);
    else setRefreshing(true);

    try {
      const [busData, locationData, historyData] = await Promise.all([
        busService.getById(id),
        busService.getLocation(id),
        busService.getTracking(id),
      ]);

      setBus(busData);
      setLocation(locationData);
      setTrackingHistory(historyData || []);
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString());
      setError(null);
    } catch (err) {
      if (isInitial) {
        setError(err.message || 'Failed to load live bus telemetry data');
      }
    } finally {
      if (isInitial) setLoading(false);
      setRefreshing(false);
    }
  };

  const handleManualRefresh = () => {
    setCountdown(REFRESH_INTERVAL_SECONDS);
    fetchBusData(false);
  };

  if (loading && !bus) {
    return <LoadingSpinner message="Retrieving live bus telemetry and GPS position..." />;
  }

  if (error && !bus) {
    return <ErrorAlert message={error} onRetry={() => fetchBusData(true)} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '3rem' }}>
      {/* Back Link */}
      <div>
        <Link
          to="/buses"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            fontWeight: 500,
            textDecoration: 'none',
            marginBottom: '0.75rem',
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Fleet Overview</span>
        </Link>
      </div>

      {/* Bus Header Card */}
      {bus && (
        <div
          className="glass-card"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1.5rem',
            flexWrap: 'wrap',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.85))',
            border: '1px solid rgba(56, 189, 248, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.25), rgba(99, 102, 241, 0.25))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
              }}
            >
              <Bus size={28} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <h1 style={{ fontSize: '1.85rem', color: 'var(--text-primary)', margin: 0 }}>
                  {bus.busNumber}
                </h1>
                <StatusBadge status={bus.status} pulse={bus.status === 'ACTIVE'} />
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0' }}>
                Registration: <strong style={{ color: 'var(--text-primary)' }}>{bus.registrationNumber}</strong>
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
            <RefreshButton
              onRefresh={handleManualRefresh}
              loading={refreshing}
              lastUpdated={lastUpdated}
              countdown={countdown}
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              GPS simulation rate: updates every {REFRESH_INTERVAL_SECONDS}s
            </span>
          </div>
        </div>
      )}

      {/* Live Telemetry Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
        {/* Speed Card */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-emerald)' }}>
            <Gauge size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
              Current Speed
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
              {formatSpeed(location?.speed)}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)' }}>
              {location?.speed > 0 ? 'In Transit' : 'Stopped / Staging'}
            </div>
          </div>
        </div>

        {/* Current GPS Coordinates */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(56, 189, 248, 0.15)', color: 'var(--accent-cyan)' }}>
            <Navigation size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
              Live GPS Coordinates
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'monospace', margin: '0.2rem 0' }}>
              {formatCoordinates(location?.latitude, location?.longitude)}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Lat: {location?.latitude?.toFixed(6) || '--'} | Lon: {location?.longitude?.toFixed(6) || '--'}
            </div>
          </div>
        </div>

        {/* Assigned Route */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-indigo)' }}>
            <RouteIcon size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
              Assigned Route
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {location?.routeNumber || bus?.assignedRouteNumber || 'Unassigned'}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {location?.routeName || bus?.assignedRouteName || 'No route linked'}
            </div>
          </div>
        </div>

        {/* Next Approaching Stop */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-amber)' }}>
            <MapPin size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
              Next Scheduled Stop
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {location?.nextStop || location?.currentStop || 'In Loop Transit'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Approaching along route
            </div>
          </div>
        </div>
      </div>

      {/* GPS Tracking Breadcrumbs History Table */}
      <section className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <History size={18} style={{ color: 'var(--accent-cyan)' }} />
            <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: 0 }}>
              Recent GPS Tracking Telemetry History
            </h3>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Latest {trackingHistory.length} breadcrumb records
          </span>
        </div>

        {trackingHistory.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            No GPS tracking points recorded yet for this vehicle.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Timestamp</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Latitude</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Longitude</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Speed</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {trackingHistory.slice(0, 10).map((record, index) => (
                  <tr
                    key={record.id || index}
                    style={{
                      borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                      background: index === 0 ? 'rgba(56, 189, 248, 0.05)' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '0.65rem 0.5rem', color: 'var(--text-secondary)' }}>
                      {record.recordedAt ? new Date(record.recordedAt).toLocaleTimeString() : 'Just now'}
                      {index === 0 && (
                        <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', padding: '0.1rem 0.35rem', borderRadius: '4px', background: 'var(--accent-cyan)', color: '#0f172a', fontWeight: 700 }}>
                          LATEST
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '0.65rem 0.5rem', fontFamily: 'monospace', color: 'var(--text-primary)' }}>
                      {record.latitude?.toFixed(6)}
                    </td>
                    <td style={{ padding: '0.65rem 0.5rem', fontFamily: 'monospace', color: 'var(--text-primary)' }}>
                      {record.longitude?.toFixed(6)}
                    </td>
                    <td style={{ padding: '0.65rem 0.5rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>
                      {formatSpeed(record.speed)}
                    </td>
                    <td style={{ padding: '0.65rem 0.5rem' }}>
                      <span style={{ color: record.speed > 0 ? 'var(--accent-emerald)' : 'var(--accent-amber)', fontSize: '0.8rem' }}>
                        {record.speed > 0 ? 'Moving' : 'Idle'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
