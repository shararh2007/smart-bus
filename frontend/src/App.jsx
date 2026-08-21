import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BusStops from './pages/BusStops';
import BusStopDetails from './pages/BusStopDetails';
import LiveArrivals from './pages/LiveArrivals';
import BusesList from './pages/BusesList';
import BusDetails from './pages/BusDetails';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stops" element={<BusStops />} />
          <Route path="/stops/:id" element={<BusStopDetails />} />
          <Route path="/arrivals" element={<LiveArrivals />} />
          <Route path="/buses" element={<BusesList />} />
          <Route path="/buses/:id" element={<BusDetails />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
