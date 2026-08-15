import React, { useState, useEffect } from 'react';
import { MapPin, Search, Plus, RefreshCw, Layers } from 'lucide-react';
import { stopService } from '../services/api';
import StopCard from '../components/StopCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

export default function BusStops() {
  const [stops, setStops] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStops = async (searchTerm = '') => {
    try {
      setLoading(true);
      setError(null);
      const data = await stopService.getAll(searchTerm);
      setStops(data);
    } catch (err) {
      setError(err.message || 'Failed to load bus stops from server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStops(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Transit Bus Stops</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Explore physical transit stops, geolocation coordinates, and connecting lines
          </p>
        </div>

        <button
          onClick={() => fetchStops(search)}
          className="btn btn-secondary"
          disabled={loading}
        >
          <RefreshCw size={16} className={loading ? 'pulse-dot' : ''} />
          Refresh
        </button>
      </div>

      {/* Search Filter */}
      <div className="search-container">
        <div className="search-input-wrapper">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search stops by name or address (e.g. Metro Hub, Wall Street, Broadway)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {error && <ErrorAlert message={error} onRetry={() => fetchStops(search)} />}

      {loading ? (
        <LoadingSpinner message="Querying bus stops from database..." />
      ) : stops.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
          <MapPin size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>No bus stops found</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            {search ? `No stops matching "${search}". Try another search term.` : 'No stops registered in the system yet.'}
          </p>
        </div>
      ) : (
        <div className="cards-grid">
          {stops.map((stop) => (
            <StopCard key={stop.id} stop={stop} />
          ))}
        </div>
      )}
    </div>
  );
}
