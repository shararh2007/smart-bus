import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Clock, MapPin, Bus, Navigation, RefreshCw, ArrowRight } from 'lucide-react';
import { stopService } from '../services/api';
import ArrivalCard from '../components/ArrivalCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import EmptyState from '../components/EmptyState';
import RefreshButton from '../components/RefreshButton';

const REFRESH_INTERVAL_SECONDS = 10;

export default function LiveArrivals() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStopId = searchParams.get('stopId') || '';

  const [stops, setStops] = useState([]);
  const [selectedStopId, setSelectedStopId] = useState(initialStopId);
  const [arrivals, setArrivals] = useState([]);
  const [loadingStops, setLoadingStops] = useState(true);
  const [loadingArrivals, setLoadingArrivals] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL_SECONDS);

  const timerRef = useRef(null);
  const countdownRef = useRef(null);

  // Load stops list on mount
  useEffect(() => {
    fetchStops();
  }, []);

  const fetchStops = async () => {
    setLoadingStops(true);
    try {
      const data = await stopService.getAll();
      setStops(data || []);
      // If no stop is selected yet, pick the first one by default
      if (!selectedStopId && data && data.length > 0) {
        const firstId = String(data[0].id);
        setSelectedStopId(firstId);
        setSearchParams({ stopId: firstId });
      }
    } catch (err) {
      setError(err.message || 'Failed to load bus stops list');
    } finally {
      setLoadingStops(false);
    }
  };

  // When selectedStopId changes, fetch arrivals and setup polling
  useEffect(() => {
    if (!selectedStopId) return;

    fetchArrivals(true);

    // Reset countdown
    setCountdown(REFRESH_INTERVAL_SECONDS);

    if (countdownRef.current) clearInterval(countdownRef.current);
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : REFRESH_INTERVAL_SECONDS));
    }, 1000);

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      fetchArrivals(false);
    }, REFRESH_INTERVAL_SECONDS * 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [selectedStopId]);

  const fetchArrivals = async (isInitial = false) => {
    if (!selectedStopId) return;
    if (isInitial) setLoadingArrivals(true);
    else setRefreshing(true);

    try {
      const data = await stopService.getArrivals(selectedStopId);
      setArrivals(data || []);
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString());
      setError(null);
    } catch (err) {
      if (isInitial) {
        setError(err.message || 'Failed to load arrival information');
      }
    } finally {
      if (isInitial) setLoadingArrivals(false);
      setRefreshing(false);
    }
  };

  const handleStopChange = (e) => {
    const newId = e.target.value;
    setSelectedStopId(newId);
    if (newId) {
      setSearchParams({ stopId: newId });
    } else {
      setSearchParams({});
    }
  };

  const handleManualRefresh = () => {
    setCountdown(REFRESH_INTERVAL_SECONDS);
    fetchArrivals(false);
  };

  const selectedStop = stops.find((s) => String(s.id) === String(selectedStopId));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '3rem' }}>
      {/* Header and Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            <Clock size={16} />
            <span>Live Telemetry Board</span>
          </div>
          <h1 style={{ fontSize: '2rem', color: 'var(--text-primary)', margin: 0 }}>
            Live Arrivals
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>
            Real-time estimated arrival times calculated from live GPS positions.
          </p>
        </div>

        {selectedStopId && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
            <RefreshButton
              onRefresh={handleManualRefresh}
              loading={refreshing}
              lastUpdated={lastUpdated}
              countdown={countdown}
            />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Auto-refreshes every {REFRESH_INTERVAL_SECONDS} seconds
            </span>
          </div>
        )}
      </div>

      {/* Stop Selector Card */}
      <div
        className="glass-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          background: 'rgba(15, 23, 42, 0.7)',
          border: '1px solid rgba(56, 189, 248, 0.2)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.95rem' }}>
            <MapPin size={18} style={{ color: 'var(--accent-cyan)' }} />
            <span>Select Bus Stop:</span>
          </div>

          <div style={{ flex: 1, minWidth: '240px' }}>
            <select
              value={selectedStopId}
              onChange={handleStopChange}
              disabled={loadingStops}
              style={{
                width: '100%',
                padding: '0.65rem 1rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(30, 41, 59, 0.9)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              {stops.map((stop) => (
                <option key={stop.id} value={stop.id} style={{ background: '#0f172a', color: '#f8fafc' }}>
                  {stop.stopName} {stop.address ? `— ${stop.address}` : ''}
                </option>
              ))}
            </select>
          </div>

          {selectedStop && (
            <Link
              to={`/stops/${selectedStop.id}`}
              className="btn-secondary"
              style={{ fontSize: '0.825rem', padding: '0.55rem 0.85rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <span>Stop Info</span>
              <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>

      {/* Arrivals Content Area */}
      {loadingArrivals && <LoadingSpinner message="Calculating real-time ETA from live bus GPS coordinates..." />}

      {error && <ErrorAlert message={error} onRetry={handleManualRefresh} />}

      {!loadingArrivals && !error && selectedStopId && arrivals.length === 0 && (
        <EmptyState
          icon={Bus}
          title="No buses approaching this stop"
          description="There are currently no active buses approaching this stop. Select another stop or check back in a few moments."
        />
      )}

      {!loadingArrivals && !error && arrivals.length > 0 && (
        <div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Found <strong>{arrivals.length}</strong> approaching {arrivals.length === 1 ? 'bus' : 'buses'} for <strong>{selectedStop?.stopName}</strong>
          </div>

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
        </div>
      )}
    </div>
  );
}
