import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bus, MapPin, Clock, Radio, ArrowRight, Activity, Zap, Compass, ShieldCheck, Search } from 'lucide-react';
import { stopService, busService, routeService } from '../services/api';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import StopCard from '../components/StopCard';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [stops, setStops] = useState([]);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [stopsData, busesData, routesData] = await Promise.all([
        stopService.getAll(),
        busService.getAll(),
        routeService.getAll(),
      ]);
      setStops(stopsData || []);
      setBuses(busesData || []);
      setRoutes(routesData || []);
    } catch (err) {
      setError(err.message || 'Failed to load transit data');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim().toLowerCase();
    // Check if query matches a stop
    const matchingStop = stops.find((s) =>
      s.stopName?.toLowerCase().includes(query) || s.address?.toLowerCase().includes(query)
    );
    if (matchingStop) {
      navigate(`/stops/${matchingStop.id}`);
      return;
    }

    // Check if query matches a bus
    const matchingBus = buses.find((b) =>
      b.busNumber?.toLowerCase().includes(query) || b.registrationNumber?.toLowerCase().includes(query)
    );
    if (matchingBus) {
      navigate(`/buses/${matchingBus.id}`);
      return;
    }

    // Fallback: go to stops with search query
    navigate(`/stops?search=${encodeURIComponent(searchQuery)}`);
  };

  const activeBuses = buses.filter((b) => b.status === 'ACTIVE');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem', paddingBottom: '3rem' }}>
      {/* Hero Section */}
      <section
        style={{
          position: 'relative',
          padding: '4rem 1.5rem 3.5rem',
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.85))',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
          overflow: 'hidden',
          textAlign: 'center',
        }}
      >
        {/* Glow backdrop effects */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '450px',
            height: '450px',
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(99, 102, 241, 0.05) 50%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '820px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(56, 189, 248, 0.12)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              color: 'var(--accent-cyan)',
              fontSize: '0.825rem',
              fontWeight: 600,
              marginBottom: '1.25rem',
            }}
          >
            <Activity size={15} style={{ animation: 'pulse 2s infinite' }} />
            <span>Simulated Real-Time GPS Tracking & Live ETA</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.25rem)',
              fontWeight: 900,
              lineHeight: 1.15,
              color: 'var(--text-primary)',
              marginBottom: '1rem',
              letterSpacing: '-0.02em',
            }}
          >
            Smart Bus Stop <br />
            <span style={{
              background: 'linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Arrival Information Platform
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--text-secondary)',
              maxWidth: '640px',
              margin: '0 auto 2rem',
              lineHeight: 1.6,
            }}
          >
            <strong>"Know when your bus will arrive."</strong> Instant passenger arrival predictions, route-aware Haversine ETA estimation, and live GPS location tracking.
          </p>

          {/* Unified Search Form */}
          <form
            onSubmit={handleSearchSubmit}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            <div style={{ width: '100%' }}>
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search bus stop (e.g. Central Metro) or bus number (e.g. BUS-101)..."
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="submit" className="btn-primary" style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem' }}>
                <Search size={16} />
                <span>Search Transit</span>
              </button>
              <Link to="/arrivals" className="btn-secondary" style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem' }}>
                <Clock size={16} />
                <span>Live Arrivals Board</span>
              </Link>
            </div>
          </form>
        </div>
      </section>

      {/* Transit Live Statistics Bar */}
      <section>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.25rem',
          }}
        >
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-emerald)' }}>
              <Bus size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                {activeBuses.length} / {buses.length}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active Moving Buses</div>
            </div>
          </div>

          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(56, 189, 248, 0.15)', color: 'var(--accent-cyan)' }}>
              <MapPin size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                {stops.length}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Covered Bus Stops</div>
            </div>
          </div>

          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-indigo)' }}>
              <Compass size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                {routes.length}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Transit Routes</div>
            </div>
          </div>

          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' }}>
            <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-amber)' }}>
              <Zap size={24} />
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                5 sec
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>GPS Simulation Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Navigation Cards */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', margin: 0 }}>
              Passenger Portals
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0' }}>
              Select a portal to view live arrivals, locate bus stops, or monitor fleet positions.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {/* Card 1: Live Arrivals */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: 'rgba(56, 189, 248, 0.15)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <Clock size={22} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                Live Arrivals Board
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Select your stop to see approaching buses, calculated distance, and real-time Haversine ETA updating automatically every 10 seconds.
              </p>
            </div>
            <Link to="/arrivals" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
              <span>Open Live Arrivals</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Card 2: Bus Stops Directory */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <MapPin size={22} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                Bus Stops Directory
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Browse all verified transit stops across the city. View serving routes, GPS coordinates, and dedicated stop arrival screens.
              </p>
            </div>
            <Link to="/stops" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
              <span>Explore Bus Stops</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Card 3: Active Fleet */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <div style={{ width: '44px', height: '44px', borderRadius: 'var(--radius-md)', background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <Radio size={22} />
              </div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                Active Buses & GPS
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Track individual buses in motion, inspect current speeds, next scheduled stops, and recent GPS breadcrumbs history.
              </p>
            </div>
            <Link to="/buses" className="btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
              <span>View Fleet Telemetry</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Access Bus Stops */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', margin: 0 }}>
              Featured Bus Stops
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.2rem 0 0 0' }}>
              Quick access to major transit hubs and departure points.
            </p>
          </div>
          <Link to="/stops" style={{ color: 'var(--accent-cyan)', fontSize: '0.875rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none' }}>
            <span>View All ({stops.length})</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {loading && <LoadingSpinner message="Loading transit stops..." />}
        {error && <ErrorAlert message={error} onRetry={fetchInitialData} />}

        {!loading && !error && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {stops.slice(0, 6).map((stop) => (
              <StopCard key={stop.id} stop={stop} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
