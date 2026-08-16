-- ==============================================================================
-- Smart Bus Stop Arrival Information Platform
-- Seed Data for Supabase PostgreSQL
-- ==============================================================================

-- 1. Seed Users (Fictional credentials for testing and administration)
INSERT INTO users (name, email, password, role) VALUES
('System Administrator', 'admin@smartbus.local', '$2a$10$w8FmNl0u20zBv68yqM3sNu6NqO4mH71v8b8cE9ZlM.sUoX8kGkY6m', 'ADMIN'),
('Transit Dispatcher', 'operator@smartbus.local', '$2a$10$w8FmNl0u20zBv68yqM3sNu6NqO4mH71v8b8cE9ZlM.sUoX8kGkY6m', 'OPERATOR'),
('Commuter Rider', 'rider@smartbus.local', '$2a$10$w8FmNl0u20zBv68yqM3sNu6NqO4mH71v8b8cE9ZlM.sUoX8kGkY6m', 'USER');

-- 2. Seed 10 Bus Stops (Realistic coordinates in a major metropolitan transit grid)
INSERT INTO bus_stops (id, stop_name, latitude, longitude, address) VALUES
(1, 'Central Metro Hub', 40.712776, -74.005974, '100 Grand Transit Boulevard, Downtown'),
(2, 'Civic Center Plaza', 40.715123, -74.002845, '250 City Hall Avenue'),
(3, 'Financial District South', 40.707812, -74.011245, '45 Wall Street'),
(4, 'Midtown Tech Center', 40.754932, -73.984016, '500 Innovation Parkway'),
(5, 'University West Campus', 40.729513, -73.996501, '70 Washington Square South'),
(6, 'University East Quad', 40.731204, -73.991280, '120 University Place'),
(7, 'Harbor Waterfront Terminal', 40.703211, -74.017540, '12 Battery Maritime Way'),
(8, 'Metropolitan General Hospital', 40.741895, -73.978210, '400 First Avenue East'),
(9, 'Eastside Innovation Park', 40.762145, -73.965412, '880 Cybernetics Drive'),
(10, 'Airport Express Terminal', 40.776927, -73.873966, 'Terminal A, Grand Central Expressway');

-- 3. Seed 3 Routes
INSERT INTO routes (id, route_number, route_name, start_location, end_location) VALUES
(1, 'RT-101', 'Downtown Airport Express', 'Central Metro Hub', 'Airport Express Terminal'),
(2, 'RT-202', 'University & Tech Corridor', 'Civic Center Plaza', 'Eastside Innovation Park'),
(3, 'RT-303', 'Metro Hospital Loop', 'Harbor Waterfront Terminal', 'Metropolitan General Hospital');

-- 4. Seed 5 Buses (Realistic statuses, coordinates, fleet numbers)
INSERT INTO buses (id, bus_number, registration_number, status, current_latitude, current_longitude) VALUES
(1, 'BUS-101', 'METRO-NY-1001', 'ACTIVE', 40.712776, -74.005974),
(2, 'BUS-102', 'METRO-NY-1002', 'ACTIVE', 40.729513, -73.996501),
(3, 'BUS-103', 'METRO-NY-1003', 'ACTIVE', 40.707812, -74.011245),
(4, 'BUS-104', 'METRO-NY-1004', 'ACTIVE', 40.741895, -73.978210),
(5, 'BUS-105', 'METRO-NY-1005', 'MAINTENANCE', 40.715123, -74.002845);

-- 5. Seed Route Stops Mapping (Ordered stops per route)
-- Route 1: RT-101 (Central Hub -> Civic Center -> Midtown Tech -> Eastside -> Airport)
INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES
(1, 1, 1),
(1, 2, 2),
(1, 4, 3),
(1, 9, 4),
(1, 10, 5);

-- Route 2: RT-202 (Civic Center -> Univ West -> Univ East -> Midtown Tech -> Eastside)
INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES
(2, 2, 1),
(2, 5, 2),
(2, 6, 3),
(2, 4, 4),
(2, 9, 5);

-- Route 3: RT-303 (Harbor -> Financial South -> Central Hub -> Hospital)
INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES
(3, 7, 1),
(3, 3, 2),
(3, 1, 3),
(3, 8, 4);

-- 6. Seed Bus Routes (Assigning buses to routes)
INSERT INTO bus_routes (bus_id, route_id) VALUES
(1, 1), -- BUS-101 on RT-101
(2, 2), -- BUS-102 on RT-202
(3, 1), -- BUS-103 on RT-101
(4, 3); -- BUS-104 on RT-303

-- 7. Seed Bus Schedules (Scheduled arrival times throughout the day)
-- Route 1 (BUS-101)
INSERT INTO bus_schedules (bus_id, route_id, stop_id, scheduled_arrival_time) VALUES
(1, 1, 1, '08:00:00'),
(1, 1, 2, '08:12:00'),
(1, 1, 4, '08:28:00'),
(1, 1, 9, '08:42:00'),
(1, 1, 10, '09:05:00'),
(1, 1, 1, '09:30:00'),
(1, 1, 2, '09:42:00'),
(1, 1, 4, '09:58:00'),
(1, 1, 9, '10:12:00'),
(1, 1, 10, '10:35:00');

-- Route 1 (BUS-103)
INSERT INTO bus_schedules (bus_id, route_id, stop_id, scheduled_arrival_time) VALUES
(3, 1, 1, '08:30:00'),
(3, 1, 2, '08:42:00'),
(3, 1, 4, '08:58:00'),
(3, 1, 9, '09:12:00'),
(3, 1, 10, '09:35:00');

-- Route 2 (BUS-102)
INSERT INTO bus_schedules (bus_id, route_id, stop_id, scheduled_arrival_time) VALUES
(2, 2, 2, '08:15:00'),
(2, 2, 5, '08:27:00'),
(2, 2, 6, '08:35:00'),
(2, 2, 4, '08:50:00'),
(2, 2, 9, '09:08:00');

-- Route 3 (BUS-104)
INSERT INTO bus_schedules (bus_id, route_id, stop_id, scheduled_arrival_time) VALUES
(4, 3, 7, '08:10:00'),
(4, 3, 3, '08:22:00'),
(4, 3, 1, '08:38:00'),
(4, 3, 8, '08:55:00');

-- 8. Seed Bus Tracking GPS Breadcrumbs
INSERT INTO bus_tracking (bus_id, latitude, longitude, speed, recorded_at) VALUES
(1, 40.712776, -74.005974, 32.5, CURRENT_TIMESTAMP - INTERVAL '15 minutes'),
(1, 40.713890, -74.004500, 38.0, CURRENT_TIMESTAMP - INTERVAL '10 minutes'),
(1, 40.714550, -74.003200, 24.0, CURRENT_TIMESTAMP - INTERVAL '5 minutes'),
(1, 40.715123, -74.002845, 0.0, CURRENT_TIMESTAMP),

(2, 40.715123, -74.002845, 30.0, CURRENT_TIMESTAMP - INTERVAL '12 minutes'),
(2, 40.722000, -73.999000, 42.0, CURRENT_TIMESTAMP - INTERVAL '6 minutes'),
(2, 40.729513, -73.996501, 15.0, CURRENT_TIMESTAMP),

(3, 40.707812, -74.011245, 28.5, CURRENT_TIMESTAMP - INTERVAL '2 minutes'),

(4, 40.703211, -74.017540, 35.0, CURRENT_TIMESTAMP - INTERVAL '8 minutes'),
(4, 40.741895, -73.978210, 22.0, CURRENT_TIMESTAMP);

-- Reset sequence IDs for PostgreSQL tables
SELECT setval('users_id_seq', (SELECT COALESCE(MAX(id), 1) FROM users));
SELECT setval('bus_stops_id_seq', (SELECT COALESCE(MAX(id), 1) FROM bus_stops));
SELECT setval('routes_id_seq', (SELECT COALESCE(MAX(id), 1) FROM routes));
SELECT setval('buses_id_seq', (SELECT COALESCE(MAX(id), 1) FROM buses));
SELECT setval('route_stops_id_seq', (SELECT COALESCE(MAX(id), 1) FROM route_stops));
SELECT setval('bus_routes_id_seq', (SELECT COALESCE(MAX(id), 1) FROM bus_routes));
SELECT setval('bus_schedules_id_seq', (SELECT COALESCE(MAX(id), 1) FROM bus_schedules));
SELECT setval('bus_tracking_id_seq', (SELECT COALESCE(MAX(id), 1) FROM bus_tracking));
