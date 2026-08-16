-- ==============================================================================
-- Smart Bus Stop Arrival Information Platform
-- Database Schema for Supabase PostgreSQL
-- ==============================================================================

-- Clean up existing tables if any (order accounts for foreign key constraints)
DROP TABLE IF EXISTS bus_tracking CASCADE;
DROP TABLE IF EXISTS bus_schedules CASCADE;
DROP TABLE IF EXISTS bus_routes CASCADE;
DROP TABLE IF EXISTS route_stops CASCADE;
DROP TABLE IF EXISTS bus_stops CASCADE;
DROP TABLE IF EXISTS routes CASCADE;
DROP TABLE IF EXISTS buses CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 1. Users Table
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Buses Table
CREATE TABLE buses (
    id BIGSERIAL PRIMARY KEY,
    bus_number VARCHAR(50) NOT NULL UNIQUE,
    registration_number VARCHAR(50) NOT NULL UNIQUE,
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE', -- ACTIVE, INACTIVE, MAINTENANCE
    current_latitude DOUBLE PRECISION,
    current_longitude DOUBLE PRECISION,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Routes Table
CREATE TABLE routes (
    id BIGSERIAL PRIMARY KEY,
    route_number VARCHAR(50) NOT NULL UNIQUE,
    route_name VARCHAR(150) NOT NULL,
    start_location VARCHAR(150) NOT NULL,
    end_location VARCHAR(150) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Bus Stops Table
CREATE TABLE bus_stops (
    id BIGSERIAL PRIMARY KEY,
    stop_name VARCHAR(150) NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    address VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Route Stops Table (Mapping routes to stops with sequence order)
CREATE TABLE route_stops (
    id BIGSERIAL PRIMARY KEY,
    route_id BIGINT NOT NULL,
    stop_id BIGINT NOT NULL,
    stop_order INT NOT NULL,
    CONSTRAINT fk_route_stops_route FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE,
    CONSTRAINT fk_route_stops_stop FOREIGN KEY (stop_id) REFERENCES bus_stops(id) ON DELETE CASCADE,
    CONSTRAINT uq_route_stop_order UNIQUE (route_id, stop_order),
    CONSTRAINT uq_route_stop_pair UNIQUE (route_id, stop_id)
);

-- 6. Bus Routes Table (Mapping assigned buses to routes)
CREATE TABLE bus_routes (
    id BIGSERIAL PRIMARY KEY,
    bus_id BIGINT NOT NULL,
    route_id BIGINT NOT NULL,
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bus_routes_bus FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE,
    CONSTRAINT fk_bus_routes_route FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE,
    CONSTRAINT uq_bus_route_pair UNIQUE (bus_id, route_id)
);

-- 7. Bus Schedules Table (Scheduled arrival times at specific stops on a route)
CREATE TABLE bus_schedules (
    id BIGSERIAL PRIMARY KEY,
    bus_id BIGINT NOT NULL,
    route_id BIGINT NOT NULL,
    stop_id BIGINT NOT NULL,
    scheduled_arrival_time TIME NOT NULL,
    CONSTRAINT fk_bus_schedules_bus FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE,
    CONSTRAINT fk_bus_schedules_route FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE CASCADE,
    CONSTRAINT fk_bus_schedules_stop FOREIGN KEY (stop_id) REFERENCES bus_stops(id) ON DELETE CASCADE
);

-- 8. Bus Tracking Table (GPS location history / breadcrumbs)
CREATE TABLE bus_tracking (
    id BIGSERIAL PRIMARY KEY,
    bus_id BIGINT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    speed DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_bus_tracking_bus FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE
);

-- Performance Indexes
CREATE INDEX idx_buses_status ON buses(status);
CREATE INDEX idx_buses_bus_number ON buses(bus_number);
CREATE INDEX idx_routes_route_number ON routes(route_number);
CREATE INDEX idx_bus_stops_stop_name ON bus_stops(stop_name);
CREATE INDEX idx_route_stops_route_id ON route_stops(route_id);
CREATE INDEX idx_route_stops_stop_id ON route_stops(stop_id);
CREATE INDEX idx_bus_routes_bus_id ON bus_routes(bus_id);
CREATE INDEX idx_bus_routes_route_id ON bus_routes(route_id);
CREATE INDEX idx_bus_schedules_stop_id ON bus_schedules(stop_id);
CREATE INDEX idx_bus_schedules_route_id ON bus_schedules(route_id);
CREATE INDEX idx_bus_schedules_bus_id ON bus_schedules(bus_id);
CREATE INDEX idx_bus_tracking_bus_id ON bus_tracking(bus_id);
CREATE INDEX idx_bus_tracking_recorded_at ON bus_tracking(recorded_at DESC);
