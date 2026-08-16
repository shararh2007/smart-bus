-- 1. Seed Users
INSERT INTO users (name, email, password, role) VALUES
('System Administrator', 'admin@smartbus.local', '$2a$10$w8FmNl0u20zBv68yqM3sNu6NqO4mH71v8b8cE9ZlM.sUoX8kGkY6m', 'ADMIN'),
('Transit Dispatcher', 'operator@smartbus.local', '$2a$10$w8FmNl0u20zBv68yqM3sNu6NqO4mH71v8b8cE9ZlM.sUoX8kGkY6m', 'OPERATOR'),
('Commuter Rider', 'rider@smartbus.local', '$2a$10$w8FmNl0u20zBv68yqM3sNu6NqO4mH71v8b8cE9ZlM.sUoX8kGkY6m', 'USER');

-- 2. Seed 10 Bus Stops (IDs 1-10)
INSERT INTO bus_stops (stop_name, latitude, longitude, address) VALUES
('Central Metro Hub', 40.712776, -74.005974, '100 Grand Transit Boulevard, Downtown'),
('Civic Center Plaza', 40.715123, -74.002845, '250 City Hall Avenue'),
('Financial District South', 40.707812, -74.011245, '45 Wall Street'),
('Midtown Tech Center', 40.754932, -73.984016, '500 Innovation Parkway'),
('University West Campus', 40.729513, -73.996501, '70 Washington Square South'),
('University East Quad', 40.731204, -73.991280, '120 University Place'),
('Harbor Waterfront Terminal', 40.703211, -74.017540, '12 Battery Maritime Way'),
('Metropolitan General Hospital', 40.741895, -73.978210, '400 First Avenue East'),
('Eastside Innovation Park', 40.762145, -73.965412, '880 Cybernetics Drive'),
('Airport Express Terminal', 40.776927, -73.873966, 'Terminal A, Grand Central Expressway');

-- 3. Seed 3 Routes (IDs 1-3)
INSERT INTO routes (route_number, route_name, start_location, end_location) VALUES
('RT-101', 'Downtown Airport Express', 'Central Metro Hub', 'Airport Express Terminal'),
('RT-202', 'University & Tech Corridor', 'Civic Center Plaza', 'Eastside Innovation Park'),
('RT-303', 'Metro Hospital Loop', 'Harbor Waterfront Terminal', 'Metropolitan General Hospital');

-- 4. Seed 5 Buses (IDs 1-5)
INSERT INTO buses (bus_number, registration_number, status, current_latitude, current_longitude) VALUES
('BUS-101', 'METRO-NY-1001', 'ACTIVE', 40.712776, -74.005974),
('BUS-102', 'METRO-NY-1002', 'ACTIVE', 40.729513, -73.996501),
('BUS-103', 'METRO-NY-1003', 'ACTIVE', 40.707812, -74.011245),
('BUS-104', 'METRO-NY-1004', 'ACTIVE', 40.741895, -73.978210),
('BUS-105', 'METRO-NY-1005', 'MAINTENANCE', 40.715123, -74.002845);

-- 5. Seed Route Stops
INSERT INTO route_stops (route_id, stop_id, stop_order) VALUES
(1, 1, 1),
(1, 2, 2),
(1, 4, 3),
(1, 9, 4),
(1, 10, 5),
(2, 2, 1),
(2, 5, 2),
(2, 6, 3),
(2, 4, 4),
(2, 9, 5),
(3, 7, 1),
(3, 3, 2),
(3, 1, 3),
(3, 8, 4);

-- 6. Seed Bus Routes
INSERT INTO bus_routes (bus_id, route_id) VALUES
(1, 1),
(2, 2),
(3, 1),
(4, 3);

-- 7. Seed Bus Schedules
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
(1, 1, 10, '10:35:00'),
(3, 1, 1, '08:30:00'),
(3, 1, 2, '08:42:00'),
(3, 1, 4, '08:58:00'),
(3, 1, 9, '09:12:00'),
(3, 1, 10, '09:35:00'),
(2, 2, 2, '08:15:00'),
(2, 2, 5, '08:27:00'),
(2, 2, 6, '08:35:00'),
(2, 2, 4, '08:50:00'),
(2, 2, 9, '09:08:00'),
(4, 3, 7, '08:10:00'),
(4, 3, 3, '08:22:00'),
(4, 3, 1, '08:38:00'),
(4, 3, 8, '08:55:00');

-- 8. Seed Bus Tracking
INSERT INTO bus_tracking (bus_id, latitude, longitude, speed, recorded_at) VALUES
(1, 40.712776, -74.005974, 32.5, CURRENT_TIMESTAMP),
(1, 40.713890, -74.004500, 38.0, CURRENT_TIMESTAMP),
(1, 40.714550, -74.003200, 24.0, CURRENT_TIMESTAMP),
(1, 40.715123, -74.002845, 0.0, CURRENT_TIMESTAMP),
(2, 40.715123, -74.002845, 30.0, CURRENT_TIMESTAMP),
(2, 40.722000, -73.999000, 42.0, CURRENT_TIMESTAMP),
(2, 40.729513, -73.996501, 15.0, CURRENT_TIMESTAMP),
(3, 40.707812, -74.011245, 28.5, CURRENT_TIMESTAMP),
(4, 40.703211, -74.017540, 35.0, CURRENT_TIMESTAMP),
(4, 40.741895, -73.978210, 22.0, CURRENT_TIMESTAMP);
