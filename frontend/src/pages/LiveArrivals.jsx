import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, MapPin, RefreshCw, AlertCircle, Radio } from 'lucide-react';
import { stopService } from '../services/api';
import ArrivalCard from '../components/ArrivalCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

export default function LiveArrivals() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialStopId = searchParams.get('stopId') || '';

  const [stops, setStops] = useState([]);
  const [selectedStopId, setSelectedStopId] = useState(initialStopId);
  const [arrivals, setArrivals] = useState([]);
  const [currentStop, setCurrentStop] = useState(null);
  const [loadingStops, setLoadingStops] = useState(true);
  const [loadingArrivals, setLoadingArrivals] = useState(false);
  const [error, setError] = useState(null);

  // Load all stops for the selector
  useEffect(() => {
    async function loadStops() {
      try {
        setLoadingStops(true);
        const data = await stopService.getAll();
        setStops(data);
        if (data.length > 0 && !selectedStopId) {
          setSelectedStopId(String(data[0].id));
        }
      } catch (err) {
        setError('Failed to load bus stops for arrival selector.');
      } finally {
        setLoadingStops(false);
      }
    }
    loadStops();
  }, []);

  // Fetch arrivals whenever selectedStopId changes
  const fetchArrivals = async (stopId) => {
    if (!stopId) return;
    try {
      setLoadingArrivals(true);
      setError(null);
      const [arrivalsData, stopData] = await Promise.all([
        stopService.getArrivals(stopId),
        stopService.getById(stopId).catch(() => null),
      ]);
      setArrivals(arrivalsData);
      setCurrentStop(stopData);
    } catch (err) {
      setError(err.message || 'Failed to fetch arrival information.');
      setArrivals([]);
    } finally {
      setLoadingArrivals(false);
    }
  };

  useEffect(() => {
    if (selectedStopId) {
      setSearchParams({ stopId: selectedStopId });
      fetchArrivals(selectedStopId);
    }
  }, [selectedStopId]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-cyan)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
            <Radio size={14} className="pulse-dot" />
            <span>Live Timetable & Arrival Monitor</span>
          </div>
          <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Live Bus Arrivals</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Select a bus stop to view incoming vehicles, timetable schedules, and real-time statuses
          </p>
        </div>

        <button
          onClick={() => fetchArrivals(selectedStopId)}
          className="btn btn-secondary"
          disabled={loadingArrivals || !selectedStopId}
        >
          <RefreshCw size={16} className={loadingArrivals ? 'pulse-dot' : ''} />
          Refresh Timetable
        </button>
      </div>

      {/* Stop Selector Bar */}
      <div className="glass-card" style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', minWidth: '130px' }}>
            <MapPin size={18} style={{ color: 'var(--accent-emerald)' }} />
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Select Bus Stop:</span>
          </div>

          <div style={{ flex: 1, minWidth: '240px' }}>
            <select
              className="form-control"
              value={selectedStopId}
              onChange={(e) => setSelectedStopId(e.target.value)}
              disabled={loadingStops}
              style={{ cursor: 'pointer', background: 'rgba(15, 23, 42, 0.9)' }}
            >
              {loadingStops ? (
                <option>Loading stops...</option>
              ) : (
                stops.map((stop) => (
                  <option key={stop.id} value={stop.id}>
                    {stop.stopName} — {stop.address || 'Central'}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        {currentStop && (
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.85rem' }}>
            <div style={{ color: 'var(--text-secondary)' }}>
              <strong>Location:</strong> {currentStop.address || currentStop.stopName}
            </div>
            <div style={{ color: 'var(--text-muted)' }}>
              GPS: {currentStop.latitude?.toFixed(4)}°, {currentStop.longitude?.toFixed(4)}°
            </div>
          </div>
        )}
      </div>

      {error && <ErrorAlert message={error} onRetry={() => fetchArrivals(selectedStopId)} />}

      {loadingArrivals ? (
        <LoadingSpinner message="Querying live arrivals and timetable schedules..." />
      ) : arrivals.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
          <Clock size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No Scheduled Arrivals</h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '450px', margin: '0 auto' }}>
            There are currently no active bus schedules configured for this stop. Select another stop or add schedules in the Admin Console.
          </p>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Upcoming Arrivals ({arrivals.length})</h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sorted by scheduled time</span>
          </div>

          <div className="cards-grid">
            {arrivals.map((arrival, idx) => (
              <ArrivalCard key={`${arrival.busId}-${arrival.routeId}-${idx}`} arrival={arrival} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
