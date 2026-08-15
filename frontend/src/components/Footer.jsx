import React from 'react';
import { Link } from 'react-router-dom';
import { Bus, Heart, Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div>
            <div className="nav-brand" style={{ marginBottom: '0.75rem' }}>
              <div className="brand-icon-wrapper">
                <Bus size={20} />
              </div>
              <span>SmartTransit Hub</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', fontSize: '0.9rem' }}>
              Next-generation public transit arrival intelligence and intelligent bus monitoring system.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                <li><Link to="/stops" style={{ transition: 'color 0.15s' }}>Bus Stops</Link></li>
                <li><Link to="/buses" style={{ transition: 'color 0.15s' }}>Fleet Tracker</Link></li>
                <li><Link to="/arrivals" style={{ transition: 'color 0.15s' }}>Live Timetables</Link></li>
                <li><Link to="/admin" style={{ transition: 'color 0.15s' }}>Dispatch Console</Link></li>
              </ul>
            </div>

            <div>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.75rem' }}>Platform Status</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--accent-emerald)' }}>
                <Activity size={16} />
                <span>Spring Boot REST Active</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                PostgreSQL Database Connected
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Smart Bus Stop Arrival Information Platform. All rights reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            Built with Spring Boot & React
          </p>
        </div>
      </div>
    </footer>
  );
}
