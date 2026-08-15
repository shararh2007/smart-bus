import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Bus, Route as RouteIcon, MapPin, Clock, Plus, Trash2, Edit2, RefreshCw, X, Check, AlertCircle } from 'lucide-react';
import { busService, routeService, stopService, scheduleService } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import { formatCoordinates, formatTime } from '../utils/formatters';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('buses');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Data lists
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [stops, setStops] = useState([]);
  const [schedules, setSchedules] = useState([]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(''); // 'bus', 'route', 'stop', 'schedule'
  const [formData, setFormData] = useState({});

  const showNotification = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const loadAllData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [busesData, routesData, stopsData, schedulesData] = await Promise.all([
        busService.getAll().catch(() => []),
        routeService.getAll().catch(() => []),
        stopService.getAll().catch(() => []),
        scheduleService.getAll().catch(() => []),
      ]);

      setBuses(busesData);
      setRoutes(routesData);
      setStops(stopsData);
      setSchedules(schedulesData);
    } catch (err) {
      setError(err.message || 'Failed to load transit data from backend');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Open Modal Handler
  const handleOpenCreateModal = (type) => {
    setModalType(type);
    if (type === 'bus') {
      setFormData({
        busNumber: `BUS-${Math.floor(100 + Math.random() * 900)}`,
        registrationNumber: `METRO-NY-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'ACTIVE',
        currentLatitude: 40.7128,
        currentLongitude: -74.006,
      });
    } else if (type === 'route') {
      setFormData({
        routeNumber: `RT-${Math.floor(100 + Math.random() * 900)}`,
        routeName: 'New Arterial Express',
        startLocation: 'Central Hub',
        endLocation: 'East Terminal',
      });
    } else if (type === 'stop') {
      setFormData({
        stopName: 'New Plaza Stop',
        latitude: 40.7300,
        longitude: -73.9900,
        address: '5th Avenue & 14th St',
      });
    } else if (type === 'schedule') {
      setFormData({
        busId: buses[0]?.id || 1,
        routeId: routes[0]?.id || 1,
        stopId: stops[0]?.id || 1,
        scheduledArrivalTime: '09:00:00',
      });
    }
    setIsModalOpen(true);
  };

  // Submit Create Handler
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === 'bus') {
        await busService.create(formData);
        showNotification(`Bus ${formData.busNumber} created successfully`);
      } else if (modalType === 'route') {
        await routeService.create(formData);
        showNotification(`Route ${formData.routeNumber} created successfully`);
      } else if (modalType === 'stop') {
        await stopService.create(formData);
        showNotification(`Stop "${formData.stopName}" created successfully`);
      } else if (modalType === 'schedule') {
        await scheduleService.create(formData);
        showNotification('Schedule entry created successfully');
      }
      setIsModalOpen(false);
      loadAllData();
    } catch (err) {
      alert(`Error creating item: ${err.message}`);
    }
  };

  // Delete Handlers
  const handleDeleteBus = async (id, busNum) => {
    if (!window.confirm(`Are you sure you want to delete bus ${busNum}?`)) return;
    try {
      await busService.delete(id);
      showNotification(`Bus ${busNum} removed`);
      loadAllData();
    } catch (err) {
      alert(`Failed to delete bus: ${err.message}`);
    }
  };

  const handleDeleteRoute = async (id, routeNum) => {
    if (!window.confirm(`Are you sure you want to delete route ${routeNum}?`)) return;
    try {
      await routeService.delete(id);
      showNotification(`Route ${routeNum} removed`);
      loadAllData();
    } catch (err) {
      alert(`Failed to delete route: ${err.message}`);
    }
  };

  const handleDeleteStop = async (id, stopName) => {
    if (!window.confirm(`Are you sure you want to delete stop "${stopName}"?`)) return;
    try {
      await stopService.delete(id);
      showNotification(`Stop "${stopName}" removed`);
      loadAllData();
    } catch (err) {
      alert(`Failed to delete stop: ${err.message}`);
    }
  };

  const handleDeleteSchedule = async (id) => {
    if (!window.confirm('Are you sure you want to delete this schedule?')) return;
    try {
      await scheduleService.delete(id);
      showNotification('Schedule entry removed');
      loadAllData();
    } catch (err) {
      alert(`Failed to delete schedule: ${err.message}`);
    }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-cyan)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
            <LayoutDashboard size={16} />
            <span>Dispatcher Console</span>
          </div>
          <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Transit Control Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Full CRUD operations over buses, routes, stops, and timetable schedules
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button onClick={loadAllData} className="btn btn-secondary" disabled={loading}>
            <RefreshCw size={16} className={loading ? 'pulse-dot' : ''} />
            Sync Database
          </button>
          <button onClick={() => handleOpenCreateModal(activeTab === 'schedules' ? 'schedule' : activeTab === 'stops' ? 'stop' : activeTab === 'routes' ? 'route' : 'bus')} className="btn btn-primary">
            <Plus size={16} />
            Add {activeTab === 'schedules' ? 'Schedule' : activeTab === 'stops' ? 'Stop' : activeTab === 'routes' ? 'Route' : 'Bus'}
          </button>
        </div>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div style={{
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          color: '#6ee7b7',
          padding: '0.85rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <Check size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      {error && <ErrorAlert message={error} onRetry={loadAllData} />}

      {/* Stats Summary Row */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card">
          <div className="stat-icon cyan"><Bus size={24} /></div>
          <div>
            <div className="stat-value">{buses.length}</div>
            <div className="stat-label">Total Buses</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue"><RouteIcon size={24} /></div>
          <div>
            <div className="stat-value">{routes.length}</div>
            <div className="stat-label">Routes Configured</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon emerald"><MapPin size={24} /></div>
          <div>
            <div className="stat-value">{stops.length}</div>
            <div className="stat-label">Stops In Grid</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple"><Clock size={24} /></div>
          <div>
            <div className="stat-value">{schedules.length}</div>
            <div className="stat-label">Timetable Schedules</div>
          </div>
        </div>
      </div>

      {/* Management Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {[
          { id: 'buses', label: 'Buses & Fleet', icon: Bus, count: buses.length },
          { id: 'routes', label: 'Transit Routes', icon: RouteIcon, count: routes.length },
          { id: 'stops', label: 'Bus Stops', icon: MapPin, count: stops.length },
          { id: 'schedules', label: 'Schedules & Timetable', icon: Clock, count: schedules.length },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`btn btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
              <span style={{
                background: isActive ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.08)',
                padding: '0.1rem 0.4rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.75rem'
              }}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {loading ? (
        <LoadingSpinner message="Loading transit database tables..." />
      ) : (
        <div>
          {/* Buses Tab */}
          {activeTab === 'buses' && (
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Bus #</th>
                    <th>Registration</th>
                    <th>Status</th>
                    <th>Assigned Route</th>
                    <th>Current GPS</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {buses.length === 0 ? (
                    <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No buses found.</td></tr>
                  ) : (
                    buses.map((b) => (
                      <tr key={b.id}>
                        <td><strong style={{ color: 'var(--accent-cyan)' }}>{b.busNumber}</strong></td>
                        <td>{b.registrationNumber}</td>
                        <td><StatusBadge status={b.status} /></td>
                        <td>{b.assignedRouteNumber ? `${b.assignedRouteNumber} (${b.assignedRouteName})` : <span style={{ color: 'var(--text-muted)' }}>Unassigned</span>}</td>
                        <td style={{ fontFamily: 'monospace', fontSize: '0.825rem' }}>{formatCoordinates(b.currentLatitude, b.currentLongitude)}</td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            onClick={() => handleDeleteBus(b.id, b.busNumber)}
                            className="btn btn-danger btn-sm"
                            title="Delete bus"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Routes Tab */}
          {activeTab === 'routes' && (
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Route #</th>
                    <th>Route Name</th>
                    <th>Origin</th>
                    <th>Destination</th>
                    <th>Total Stops</th>
                    <th>Active Fleet</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.length === 0 ? (
                    <tr><td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No routes found.</td></tr>
                  ) : (
                    routes.map((r) => (
                      <tr key={r.id}>
                        <td><strong style={{ color: 'var(--accent-indigo)' }}>{r.routeNumber}</strong></td>
                        <td>{r.routeName}</td>
                        <td>{r.startLocation}</td>
                        <td>{r.endLocation}</td>
                        <td>{r.totalStops || 0}</td>
                        <td>{r.activeBuses || 0}</td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            onClick={() => handleDeleteRoute(r.id, r.routeNumber)}
                            className="btn btn-danger btn-sm"
                            title="Delete route"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Stops Tab */}
          {activeTab === 'stops' && (
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Stop Name</th>
                    <th>Address / Location</th>
                    <th>Latitude</th>
                    <th>Longitude</th>
                    <th>Passing Routes</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stops.length === 0 ? (
                    <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No stops found.</td></tr>
                  ) : (
                    stops.map((s) => (
                      <tr key={s.id}>
                        <td><strong style={{ color: 'var(--text-primary)' }}>{s.stopName}</strong></td>
                        <td>{s.address || 'Central'}</td>
                        <td style={{ fontFamily: 'monospace' }}>{s.latitude?.toFixed(4)}°</td>
                        <td style={{ fontFamily: 'monospace' }}>{s.longitude?.toFixed(4)}°</td>
                        <td>{s.routesPassingCount || 0} routes</td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            onClick={() => handleDeleteStop(s.id, s.stopName)}
                            className="btn btn-danger btn-sm"
                            title="Delete stop"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Schedules Tab */}
          {activeTab === 'schedules' && (
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Scheduled Time</th>
                    <th>Route</th>
                    <th>Bus #</th>
                    <th>Stop Name</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {schedules.length === 0 ? (
                    <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No schedules found.</td></tr>
                  ) : (
                    schedules.map((sc) => (
                      <tr key={sc.id}>
                        <td><strong style={{ color: 'var(--accent-cyan)' }}>{formatTime(sc.scheduledArrivalTime)}</strong></td>
                        <td>{sc.routeNumber} ({sc.routeName})</td>
                        <td>{sc.busNumber}</td>
                        <td>{sc.stopName}</td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            onClick={() => handleDeleteSchedule(sc.id)}
                            className="btn btn-danger btn-sm"
                            title="Delete schedule"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Modal for Creating new item */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.3rem' }}>
                Add New {modalType.toUpperCase()}
              </h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit}>
              {modalType === 'bus' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Bus Fleet Number</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.busNumber || ''}
                      onChange={(e) => setFormData({ ...formData, busNumber: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Registration Number</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.registrationNumber || ''}
                      onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select
                      className="form-control"
                      value={formData.status || 'ACTIVE'}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    >
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="INACTIVE">INACTIVE</option>
                      <option value="MAINTENANCE">MAINTENANCE</option>
                    </select>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Initial Latitude</label>
                      <input
                        type="number"
                        step="any"
                        className="form-control"
                        value={formData.currentLatitude || 0}
                        onChange={(e) => setFormData({ ...formData, currentLatitude: parseFloat(e.target.value) })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Initial Longitude</label>
                      <input
                        type="number"
                        step="any"
                        className="form-control"
                        value={formData.currentLongitude || 0}
                        onChange={(e) => setFormData({ ...formData, currentLongitude: parseFloat(e.target.value) })}
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {modalType === 'route' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Route Number</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.routeNumber || ''}
                      onChange={(e) => setFormData({ ...formData, routeNumber: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Route Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.routeName || ''}
                      onChange={(e) => setFormData({ ...formData, routeName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Start Terminal</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.startLocation || ''}
                      onChange={(e) => setFormData({ ...formData, startLocation: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">End Terminal</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.endLocation || ''}
                      onChange={(e) => setFormData({ ...formData, endLocation: e.target.value })}
                      required
                    />
                  </div>
                </>
              )}

              {modalType === 'stop' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Stop Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.stopName || ''}
                      onChange={(e) => setFormData({ ...formData, stopName: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Address / Landmark</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.address || ''}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Latitude</label>
                      <input
                        type="number"
                        step="any"
                        className="form-control"
                        value={formData.latitude || 0}
                        onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Longitude</label>
                      <input
                        type="number"
                        step="any"
                        className="form-control"
                        value={formData.longitude || 0}
                        onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) })}
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {modalType === 'schedule' && (
                <>
                  <div className="form-group">
                    <label className="form-label">Select Bus</label>
                    <select
                      className="form-control"
                      value={formData.busId || ''}
                      onChange={(e) => setFormData({ ...formData, busId: parseInt(e.target.value, 10) })}
                    >
                      {buses.map((b) => (
                        <option key={b.id} value={b.id}>{b.busNumber} ({b.registrationNumber})</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Select Route</label>
                    <select
                      className="form-control"
                      value={formData.routeId || ''}
                      onChange={(e) => setFormData({ ...formData, routeId: parseInt(e.target.value, 10) })}
                    >
                      {routes.map((r) => (
                        <option key={r.id} value={r.id}>{r.routeNumber} — {r.routeName}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Select Bus Stop</label>
                    <select
                      className="form-control"
                      value={formData.stopId || ''}
                      onChange={(e) => setFormData({ ...formData, stopId: parseInt(e.target.value, 10) })}
                    >
                      {stops.map((s) => (
                        <option key={s.id} value={s.id}>{s.stopName}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Scheduled Arrival Time (HH:mm:ss)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.scheduledArrivalTime || '09:00:00'}
                      onChange={(e) => setFormData({ ...formData, scheduledArrivalTime: e.target.value })}
                      placeholder="09:30:00"
                      required
                    />
                  </div>
                </>
              )}

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Save to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
