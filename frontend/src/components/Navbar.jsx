import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Bus, MapPin, Clock, LayoutDashboard, Shield, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="nav-brand" onClick={closeMobile}>
          <div className="brand-icon-wrapper">
            <Bus size={22} />
          </div>
          <span>SmartTransit</span>
        </Link>

        <ul className={`nav-links ${mobileOpen ? 'mobile-open' : ''}`}>
          <li>
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobile}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/stops" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobile}>
              <MapPin size={16} />
              Bus Stops
            </NavLink>
          </li>
          <li>
            <NavLink to="/buses" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobile}>
              <Bus size={16} />
              Fleet & Buses
            </NavLink>
          </li>
          <li>
            <NavLink to="/arrivals" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobile}>
              <Clock size={16} />
              Live Arrivals
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin" className={({ isActive }) => `nav-link nav-admin-btn ${isActive ? 'active' : ''}`} onClick={closeMobile}>
              <Shield size={16} />
              Admin
            </NavLink>
          </li>
        </ul>

        <button
          className="mobile-toggle-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
