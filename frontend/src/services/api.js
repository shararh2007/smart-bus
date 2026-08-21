import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Response error handler
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMsg = error.response?.data?.message || error.message || 'Network communication error';
    return Promise.reject(new Error(errorMsg));
  }
);

// Bus API Services
export const busService = {
  getAll: (status) => apiClient.get('/buses', { params: status ? { status } : {} }).then((res) => res.data),
  getById: (id) => apiClient.get(`/buses/${id}`).then((res) => res.data),
  create: (busData) => apiClient.post('/buses', busData).then((res) => res.data),
  update: (id, busData) => apiClient.put(`/buses/${id}`, busData).then((res) => res.data),
  delete: (id) => apiClient.delete(`/buses/${id}`).then((res) => res.data),
  getLocation: (id) => apiClient.get(`/buses/${id}/location`).then((res) => res.data),
  getTracking: (id) => apiClient.get(`/buses/${id}/tracking`).then((res) => res.data),
};

// Route API Services
export const routeService = {
  getAll: () => apiClient.get('/routes').then((res) => res.data),
  getById: (id) => apiClient.get(`/routes/${id}`).then((res) => res.data),
  create: (routeData) => apiClient.post('/routes', routeData).then((res) => res.data),
  update: (id, routeData) => apiClient.put(`/routes/${id}`, routeData).then((res) => res.data),
  delete: (id) => apiClient.delete(`/routes/${id}`).then((res) => res.data),
  getStops: (id) => apiClient.get(`/routes/${id}/stops`).then((res) => res.data),
  getBuses: (id) => apiClient.get(`/routes/${id}/buses`).then((res) => res.data),
  addStop: (id, stopData) => apiClient.post(`/routes/${id}/stops`, stopData).then((res) => res.data),
  removeStop: (id, stopId) => apiClient.delete(`/routes/${id}/stops/${stopId}`).then((res) => res.data),
};

// Stop API Services
export const stopService = {
  getAll: (search) => apiClient.get('/stops', { params: search ? { search } : {} }).then((res) => res.data),
  getById: (id) => apiClient.get(`/stops/${id}`).then((res) => res.data),
  create: (stopData) => apiClient.post('/stops', stopData).then((res) => res.data),
  update: (id, stopData) => apiClient.put(`/stops/${id}`, stopData).then((res) => res.data),
  delete: (id) => apiClient.delete(`/stops/${id}`).then((res) => res.data),
  getArrivals: (stopId) => apiClient.get(`/stops/${stopId}/arrivals`).then((res) => res.data),
};

// Schedule API Services
export const scheduleService = {
  getAll: (params) => apiClient.get('/schedules', { params }).then((res) => res.data),
  getById: (id) => apiClient.get(`/schedules/${id}`).then((res) => res.data),
  create: (scheduleData) => apiClient.post('/schedules', scheduleData).then((res) => res.data),
  update: (id, scheduleData) => apiClient.put(`/schedules/${id}`, scheduleData).then((res) => res.data),
  delete: (id) => apiClient.delete(`/schedules/${id}`).then((res) => res.data),
};

// Tracking API Services
export const trackingService = {
  record: (data) => apiClient.post('/tracking', data).then((res) => res.data),
  getBusLocation: (busId) => apiClient.get(`/tracking/buses/${busId}/location`).then((res) => res.data),
  getBusTracking: (busId) => apiClient.get(`/tracking/buses/${busId}`).then((res) => res.data),
};

// Direct convenience helpers matching requirements
export const getBuses = busService.getAll;
export const getBus = busService.getById;
export const getBusLocation = busService.getLocation;
export const getBusTracking = busService.getTracking;
export const getStops = stopService.getAll;
export const getStop = stopService.getById;
export const getArrivals = stopService.getArrivals;
export const getRoutes = routeService.getAll;
export const getRoute = routeService.getById;

export default apiClient;
