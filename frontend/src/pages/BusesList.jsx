import React, { useState, useEffect } from 'react';
import { Radio, Bus, RefreshCw, Filter } from 'lucide-react';
import { busService } from '../services/api';
import BusCard from '../components/BusCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import EmptyState from '../components/EmptyState';

export default function BusesList() {
  const [buses, setBuses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBuses();
  }, []);

  const fetchBuses = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await busService.getAll();
      setBuses(data || []);
    } catch (err) {
      setError(err.message || 'Failed to retrieve buses fleet data');
    } finally {
      setLoading(false);
    }
  };

  const filteredBuses = buses.filter((bus) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      bus.busNumber?.toLowerCase().includes(term) ||
      bus.registrationNumber?.toLowerCase().includes(term) ||
      bus.assignedRouteNumber?.toLowerCase().includes(term);

    const matchesStatus =
      statusFilter === 'ALL' || bus.status?.toUpperCase() === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '3rem' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            <Radio size={16} />
            <span>Fleet Operations</span>
          </div>
          <h1 style={{ fontSize: '2rem', color: 'var(--text-primary)', margin: 0 }}>
            Transit Buses Fleet
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0' }}>
            Monitor active transit vehicles, assigned routes, and live GPS locations.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchBuses}
          disabled={loading}
          className="btn-secondary"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.55rem 1rem' }}
        >
          <RefreshCw size={14} style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }} />
          <span>Refresh Fleet</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ flex: 1, minWidth: '260px' }}>
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search by bus number (e.g. BUS-101), registration, or route..."
          />
        </div>

        {/* Status Filter Buttons */}
        <div style={{ display: 'flex', gap: '0.4rem', background: 'rgba(15, 23, 42, 0.6)', padding: '0.35rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
          {['ALL', 'ACTIVE', 'MAINTENANCE', 'INACTIVE'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: statusFilter === status ? 'var(--accent-cyan)' : 'transparent',
                color: statusFilter === status ? '#0f172a' : 'var(--text-secondary)',
                fontWeight: statusFilter === status ? 700 : 500,
                fontSize: '0.8rem',
                cursor: 'pointer',
                transition: 'var(--transition-fast)',
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      {loading && <LoadingSpinner message="Retrieving transit bus fleet..." />}

      {error && <ErrorAlert message={error} onRetry={fetchBuses} />}

      {!loading && !error && filteredBuses.length === 0 && (
        <EmptyState
          icon={Bus}
          title="No buses match criteria"
          description={
            searchTerm || statusFilter !== 'ALL'
              ? 'No vehicles found matching the selected search query and status filter.'
              : 'There are currently no buses in the fleet system.'
          }
          actionLabel={searchTerm || statusFilter !== 'ALL' ? 'Reset Filters' : null}
          onAction={() => {
            setSearchTerm('');
            setStatusFilter('ALL');
          }}
        />
      )}

      {!loading && !error && filteredBuses.length > 0 && (
        <div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Showing <strong>{filteredBuses.length}</strong> of {buses.length} vehicles
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {filteredBuses.map((bus) => (
              <BusCard key={bus.id} bus={bus} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
