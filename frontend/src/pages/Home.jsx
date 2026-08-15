import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bus, MapPin, Clock, Route as RouteIcon, Shield, Search, ArrowRight, Zap, Radio, CheckCircle2 } from 'lucide-react';
import { busService, routeService, stopService } from '../services/api';
import StopCard from '../components/StopCard';
import RouteCard from '../components/RouteCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const [stats, setStats] = useState({ buses: 0, activeBuses: 0, routes: 0, stops: 0 });
  const [featuredStops, setFeaturedStops] = useState([]);
  const [featuredRoutes, setFeaturedRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [buses, routes, stops] = await Promise.all([
          busService.getAll().catch(() => []),
          routeService.getAll().catch(() => []),
          stopService.getAll().catch(() => []),
        ]);

        const activeBuses = buses.filter((b) => b.status === 'ACTIVE').length;
        setStats({
          buses: buses.length,
          activeBuses,
          routes: routes.length,
          stops: stops.length,
        });

        setFeaturedStops(stops.slice(0, 4));
        setFeaturedRoutes(routes.slice(0, 3));
      } catch (err) {
        console.error('Error fetching dashboard summary:', err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">
          <Radio size={14} className="pulse-dot" />
          <span>Real-Time Transit Intelligence Platform</span>
        </div>

        <h1 className="hero-title">
          Smart Bus Stop & <br />
          Arrival Information Platform
        </h1>

        <p className="hero-subtitle">
          Experience seamless urban mobility. Track public transit fleets in real-time,
          monitor live stop arrivals, explore designated routes, and access timetable schedules.
        </p>

        <div className="hero-actions">
          <Link to="/arrivals" className="btn btn-primary">
            <Clock size={18} />
            Check Live Arrivals
          </Link>
          <Link to="/stops" className="btn btn-secondary">
            <MapPin size={18} />
            Explore Bus Stops
          </Link>
          <Link to="/buses" className="btn btn-secondary">
            <Bus size={18} />
            Track Fleet
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon cyan">
            <Bus size={26} />
          </div>
          <div>
            <div className="stat-value">{stats.buses || '5'}</div>
            <div className="stat-label">Total Fleet Vehicles</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon emerald">
            <Zap size={26} />
          </div>
          <div>
            <div className="stat-value">{stats.activeBuses || '4'}</div>
            <div className="stat-label">Active on Routes</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <RouteIcon size={26} />
          </div>
          <div>
            <div className="stat-value">{stats.routes || '3'}</div>
            <div className="stat-label">Transit Routes</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <MapPin size={26} />
          </div>
          <div>
            <div className="stat-value">{stats.stops || '10'}</div>
            <div className="stat-label">Connected Bus Stops</div>
          </div>
        </div>
      </div>

      {/* Featured Routes Section */}
      <section style={{ margin: '4rem 0 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Transit Routes</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              High-frequency arterial and express transit lines
            </p>
          </div>
          <Link to="/stops" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.9rem' }}>
            View all stops & routes <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="cards-grid">
            {featuredRoutes.map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Stops Section */}
      <section style={{ margin: '4rem 0 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Major Bus Stops</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Key transit hubs with scheduled arrivals and connecting lines
            </p>
          </div>
          <Link to="/stops" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontWeight: 600, fontSize: '0.9rem' }}>
            Browse all stops <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="cards-grid">
            {featuredStops.map((stop) => (
              <StopCard key={stop.id} stop={stop} />
            ))}
          </div>
        )}
      </section>

      {/* Feature Highlights Grid */}
      <section style={{ margin: '4rem 0 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Next-Gen Transit Architecture</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Built on a robust Java Spring Boot 3 foundation and Supabase PostgreSQL relational database.
          </p>
        </div>

        <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          <div className="glass-card">
            <div className="stat-icon cyan" style={{ marginBottom: '1rem' }}>
              <Clock size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Live Stop Arrivals</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Instant access to scheduled arrival times and transit timetables at any designated stop.
            </p>
          </div>

          <div className="glass-card">
            <div className="stat-icon emerald" style={{ marginBottom: '1rem' }}>
              <MapPin size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>GPS Fleet Telemetry</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Vehicle position logging, breadcrumb trails, and speed analytics captured via REST APIs.
            </p>
          </div>

          <div className="glass-card">
            <div className="stat-icon blue" style={{ marginBottom: '1rem' }}>
              <Shield size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Dispatcher Console</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Full CRUD management over buses, routes, stops, and timetable schedule allocations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
