import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Navigation, Clock, Bus, ArrowLeft, Radio, AlertCircle } from 'lucide-react';
import { stopService } from '../services/api';
import ArrivalCard from '../components/ArrivalCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import EmptyState from '../components/EmptyState';
import RefreshButton from '../components/RefreshButton';
import { formatCoordinates } from '../utils/formatters';

const REFRESH_INTERVAL_SECONDS = 10;

export default function BusStopDetails() {
  const { id } = useParams();
  const [stop, setStop] = useState(null);
  const [arrivals, setArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL_SECONDS);

  const timerRef = useRef(null);
  const countdownRef = useRef(null);

  // Initial load
  useEffect(() => {
    fetchStopDetails();
    fetchArrivals(true);
  }, [id]);

  // Periodic polling setup with cleanup
  useEffect(() => {
    // Reset countdown
    setCountdown(REFRESH_INTERVAL_SECONDS);

    // 1-second interval to update countdown
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : REFRESH_INTERVAL_SECONDS));
    }, 1000);

    // 10-second interval for background data refresh
    timerRef.current = setInterval(() => {
      fetchArrivals(false);
    }, REFRESH_INTERVAL_SECONDS * 1000);

    // Cleanup on unmount or id change
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [id]);

  const fetchStopDetails = async () => {
    try {
      const stopData = await stopService.getById(id);
      setStop(stopData);
    } catch (err) {
      setError(err.message || 'Failed to retrieve stop details');
    }
  };

  const fetchArrivals = async (isInitial = false) => {
    if (isInitial) setLoading(true);
    else setRefreshing(true);

    try {
      const arrivalsData = await stopService.getArrivals(id);
      setArrivals(arrivalsData || []);
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString());
      setError(null);
    } catch (err) {
      if (isInitial) {
        setError(err.message || 'Failed to load arrival information');
      }
    } finally {
      if (isInitial) setLoading(false);
      setRefreshing(false);
    }
  };

  const handleManualRefresh = () => {
    setCountdown(REFRESH_INTERVAL_SECONDS);
    fetchArrivals(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '3rem' }}>
      {/* Back Link & Navigation */}
      <div>
        <Link
          to="/stops"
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
          <span>Back to All Bus Stops</span>
        </Link>
      </div>

      {/* Stop Header Banner */}
      {stop && (
        <div
          className="glass-card"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1.5rem',
            flexWrap: 'wrap',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.8))',
            border: '1px solid rgba(56, 189, 248, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.25), rgba(99, 102, 241, 0.25))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                flexShrink: 0,
              }}
            >
              <MapPin size={26} />
            </div>

            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Bus Stop #{stop.id}
              </div>
              <h1 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', margin: '0.2rem 0' }}>
                {stop.stopName}
              </h1>
              {stop.address && (
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {stop.address}
                </p>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                <Navigation size={13} style={{ color: 'var(--accent-amber)' }} />
                <span>GPS: <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{formatCoordinates(stop.latitude, stop.longitude)}</span></span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
            <RefreshButton
              onRefresh={handleManualRefresh}
              loading={refreshing}
              lastUpdated={lastUpdated}
              countdown={countdown}
            />
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Auto-refreshes every {REFRESH_INTERVAL_SECONDS}s as simulated buses move
            </div>
          </div>
        </div>
      )}

      {/* Main Content: Live Approaching Buses */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={20} style={{ color: 'var(--accent-cyan)' }} />
              <span>Live Approaching Buses</span>
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0' }}>
              Estimated arrival times calculated dynamically from live bus GPS locations using the Haversine formula.
            </p>
          </div>
        </div>

        {loading && <LoadingSpinner message="Calculating live bus arrivals and ETA..." />}

        {error && <ErrorAlert message={error} onRetry={handleManualRefresh} />}

        {!loading && !error && arrivals.length === 0 && (
          <EmptyState
            icon={Bus}
            title="No buses currently approaching"
            description="No active buses serving this stop are currently in transit. Please check back shortly or explore other stops."
            actionLabel="View All Bus Stops"
            actionLink="/stops"
          />
        )}

        {!loading && !error && arrivals.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {arrivals.map((arrival, index) => (
              <ArrivalCard key={`${arrival.busId}-${arrival.routeId}-${index}`} arrival={arrival} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
