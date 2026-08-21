import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Search, RefreshCw } from 'lucide-react';
import { stopService } from '../services/api';
import StopCard from '../components/StopCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import EmptyState from '../components/EmptyState';

export default function BusStops() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [stops, setStops] = useState([]);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStops();
  }, []);

  const fetchStops = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await stopService.getAll();
      setStops(data || []);
    } catch (err) {
      setError(err.message || 'Failed to load bus stops from server');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  const filteredStops = stops.filter((stop) => {
    const term = searchTerm.toLowerCase();
    const nameMatch = stop.stopName?.toLowerCase().includes(term);
    const addressMatch = stop.address?.toLowerCase().includes(term);
    return nameMatch || addressMatch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '3rem' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            <MapPin size={16} />
            <span>Transit Directory</span>
          </div>
          <h1 style={{ fontSize: '2rem', color: 'var(--text-primary)', margin: 0 }}>
            Bus Stops
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>
            Select a bus stop to view real-time approaching buses and estimated arrival times.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchStops}
          disabled={loading}
          className="btn-secondary"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.55rem 1rem' }}
        >
          <RefreshCw size={14} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
          <span>Refresh Stops</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <SearchBar
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Filter by stop name (e.g. Metro Hub, Wall Street) or address..."
        />
      </div>

      {/* Content Area */}
      {loading && <LoadingSpinner message="Retrieving transit stops from backend..." />}

      {error && <ErrorAlert message={error} onRetry={fetchStops} />}

      {!loading && !error && filteredStops.length === 0 && (
        <EmptyState
          icon={MapPin}
          title={searchTerm ? 'No matching bus stops' : 'No bus stops available'}
          description={
            searchTerm
              ? `No bus stops found matching "${searchTerm}". Try adjusting your search term.`
              : 'There are currently no bus stops registered in the transit network.'
          }
          actionLabel={searchTerm ? 'Clear Search Filter' : null}
          onAction={() => handleSearchChange('')}
        />
      )}

      {!loading && !error && filteredStops.length > 0 && (
        <div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Showing <strong>{filteredStops.length}</strong> of {stops.length} bus stops
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {filteredStops.map((stop) => (
              <StopCard key={stop.id} stop={stop} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
