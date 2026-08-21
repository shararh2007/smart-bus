import React from 'react';
import { Bus, Heart, Terminal, Database, Server, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer" style={{ marginTop: 'auto', borderTop: '1px solid rgba(255, 255, 255, 0.06)', background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(16px)', padding: '2.5rem 1.5rem 1.5rem' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <div style={{ padding: '0.4rem', borderRadius: 'var(--radius-sm)', background: 'var(--accent-cyan)', color: '#0f172a' }}>
                <Bus size={18} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                Smart Bus Stop Platform
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Know when your bus will arrive. Real-time passenger arrival prediction, route-aware Haversine ETA estimation, and live GPS tracking simulation.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.85rem' }}>
              Quick Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Home Landing</Link>
              <Link to="/stops" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Bus Stops Directory</Link>
              <Link to="/arrivals" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Live Arrivals Board</Link>
              <Link to="/buses" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Active Fleet Tracking</Link>
              <Link to="/admin" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Transit Admin Console</Link>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.85rem' }}>
              Architecture & Stack
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.55rem', borderRadius: 'var(--radius-sm)', background: 'rgba(56, 189, 248, 0.12)', color: 'var(--accent-cyan)', border: '1px solid rgba(56, 189, 248, 0.25)' }}>
                React 18 SPA
              </span>
              <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.55rem', borderRadius: 'var(--radius-sm)', background: 'rgba(16, 185, 129, 0.12)', color: 'var(--accent-emerald)', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
                Spring Boot 3
              </span>
              <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.55rem', borderRadius: 'var(--radius-sm)', background: 'rgba(99, 102, 241, 0.12)', color: 'var(--accent-indigo)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
                PostgreSQL / JPA
              </span>
              <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.55rem', borderRadius: 'var(--radius-sm)', background: 'rgba(245, 158, 11, 0.12)', color: 'var(--accent-amber)', border: '1px solid rgba(245, 158, 11, 0.25)' }}>
                Haversine ETA
              </span>
              <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.55rem', borderRadius: 'var(--radius-sm)', background: 'rgba(236, 72, 153, 0.12)', color: '#f472b6', border: '1px solid rgba(236, 72, 153, 0.25)' }}>
                GPS Simulation
              </span>
            </div>
          </div>
        </div>

        <div style={{ paddingTop: '1.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Smart Bus Stop Arrival Information Platform. Built for academic & transit demonstration.
        </div>
      </div>
    </footer>
  );
}
