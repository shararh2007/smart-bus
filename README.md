# Smart Bus Stop Arrival Information Platform (Phases 1, 2 & 3)

A modern, full-stack transit intelligence platform designed to deliver real-time bus tracking, stop arrival schedules, route sequence exploration, and dispatcher fleet management.

---

## 1. Project Title & Overview

The **Smart Bus Stop Arrival Information Platform** is an enterprise-grade transit system that connects commuters and transit operators with real-time transit information.

This release combines:
- **Phase 1**: Project Structure, Environment Setup, and React SPA.
- **Phase 2**: Relational Database Schema & Realistic Seed Data for Supabase PostgreSQL.
- **Phase 3**: Layered Spring Boot 3 REST Backend with validation, DTO abstractions, exception handling, and CORS security.

---

## 2. Technology Stack

### Frontend
- **Framework**: React.js 18 (Vite, JavaScript)
- **Routing**: React Router DOM 6
- **HTTP Client**: Axios
- **Styling**: Vanilla Modern CSS (Glassmorphism, custom design system, responsive grid layouts)
- **Icons**: Lucide React

### Backend
- **Framework**: Java 17+, Spring Boot 3.2.x
- **Build Tool**: Apache Maven
- **Core Modules**:
  - `Spring Web` (RESTful Web APIs)
  - `Spring Data JPA` (Object-Relational Mapping & Repositories)
  - `Jakarta Validation` (Input validation & constraint checking)
  - `PostgreSQL Driver` (Database connectivity to Supabase)
  - `H2 Database` (Embedded runtime fallback for testing)

### Database
- **Provider**: Supabase PostgreSQL (or any standard PostgreSQL 14+ instance)
- **Relational Integrity**: Foreign keys, unique constraints, and B-Tree indexes.

---

## 3. Layered System Architecture

```
Commuter / Dispatcher Browser
             │
      [React Frontend] (Port 5173)
             │  HTTP / JSON (REST)
             ▼
      [CORS Filter]
             │
    [REST Controllers] (/api/...)
             │  DTOs & Validation
             ▼
      [Service Layer] (Business Logic)
             │
    [JPA Repositories]
             │  Hibernate ORM / SQL
             ▼
  [Supabase PostgreSQL] (8 Relational Tables)
```

---

## 4. Folder & File Structure

```
smart-bus-stop-platform/
│
├── database/
│   ├── schema.sql           # PostgreSQL / Supabase DDL (8 tables, constraints, indexes)
│   └── seed.sql             # Realistic seed data (5 buses, 3 routes, 10 stops, schedules, breadcrumbs)
│
├── backend/
│   ├── pom.xml              # Maven configuration
│   ├── .env.example         # Backend environment variables
│   └── src/
│       ├── main/
│       │   ├── java/com/smartbus/
│       │   │   ├── SmartBusApplication.java
│       │   │   ├── config/
│       │   │   │   └── CorsConfig.java
│       │   │   ├── controller/
│       │   │   │   ├── BusController.java
│       │   │   │   ├── RouteController.java
│       │   │   │   ├── BusStopController.java
│       │   │   │   ├── ScheduleController.java
│       │   │   │   ├── TrackingController.java
│       │   │   │   └── ArrivalController.java
│       │   │   ├── dto/
│       │   │   │   ├── BusDTO.java
│       │   │   │   ├── RouteDTO.java
│       │   │   │   ├── BusStopDTO.java
│       │   │   │   ├── RouteStopDTO.java
│       │   │   │   ├── ScheduleDTO.java
│       │   │   │   ├── TrackingDTO.java
│       │   │   │   ├── LocationDTO.java
│       │   │   │   ├── ArrivalDTO.java
│       │   │   │   └── ErrorResponseDTO.java
│       │   │   ├── entity/
│       │   │   │   ├── User.java
│       │   │   │   ├── Bus.java
│       │   │   │   ├── Route.java
│       │   │   │   ├── BusStop.java
│       │   │   │   ├── RouteStop.java
│       │   │   │   ├── BusRoute.java
│       │   │   │   ├── BusSchedule.java
│       │   │   │   └── BusTracking.java
│       │   │   ├── exception/
│       │   │   │   ├── ResourceNotFoundException.java
│       │   │   │   ├── BadRequestException.java
│       │   │   │   └── GlobalExceptionHandler.java
│       │   │   ├── repository/
│       │   │   │   ├── UserRepository.java
│       │   │   │   ├── BusRepository.java
│       │   │   │   ├── RouteRepository.java
│       │   │   │   ├── BusStopRepository.java
│       │   │   │   ├── RouteStopRepository.java
│       │   │   │   ├── BusRouteRepository.java
│       │   │   │   ├── BusScheduleRepository.java
│       │   │   │   └── BusTrackingRepository.java
│       │   │   └── service/
│       │   │       ├── BusService.java
│       │   │       ├── RouteService.java
│       │   │       ├── BusStopService.java
│       │   │       ├── ScheduleService.java
│       │   │       ├── TrackingService.java
│       │   │       ├── ArrivalService.java
│       │   │       └── impl/
│       │   │           ├── BusServiceImpl.java
│       │   │           ├── RouteServiceImpl.java
│       │   │           ├── BusStopServiceImpl.java
│       │   │           ├── ScheduleServiceImpl.java
│       │   │           ├── TrackingServiceImpl.java
│       │   │           └── ArrivalServiceImpl.java
│       │   └── resources/
│       │       ├── application.properties
│       │       ├── schema.sql
│       │       └── data.sql
│       └── test/
│           └── java/com/smartbus/
│               └── SmartBusApplicationTests.java
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── BusCard.jsx
│       │   ├── StopCard.jsx
│       │   ├── RouteCard.jsx
│       │   ├── ArrivalCard.jsx
│       │   ├── StatusBadge.jsx
│       │   ├── LoadingSpinner.jsx
│       │   └── ErrorAlert.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── BusStops.jsx
│       │   ├── BusDetails.jsx
│       │   ├── LiveArrivals.jsx
│       │   ├── AdminLogin.jsx
│       │   └── AdminDashboard.jsx
│       ├── services/
│       │   └── api.js
│       └── utils/
│           └── formatters.js
│
├── .env.example
└── README.md
```

---

## 5. Database Tables & Fields

1. **`users`**: System riders, operators, and administrators.
   - `id` (BIGSERIAL PRIMARY KEY)
   - `name` (VARCHAR(100) NOT NULL)
   - `email` (VARCHAR(150) UNIQUE NOT NULL)
   - `password` (VARCHAR(255) NOT NULL)
   - `role` (VARCHAR(50) NOT NULL DEFAULT 'USER')
   - `created_at` (TIMESTAMP WITH TIME ZONE)

2. **`buses`**: Fleet vehicles with status and latest coordinates.
   - `id` (BIGSERIAL PRIMARY KEY)
   - `bus_number` (VARCHAR(50) UNIQUE NOT NULL)
   - `registration_number` (VARCHAR(50) UNIQUE NOT NULL)
   - `status` (VARCHAR(50) NOT NULL DEFAULT 'ACTIVE')
   - `current_latitude` (DOUBLE PRECISION)
   - `current_longitude` (DOUBLE PRECISION)
   - `updated_at` (TIMESTAMP WITH TIME ZONE)

3. **`routes`**: Transit corridors with origin and destination terminals.
   - `id` (BIGSERIAL PRIMARY KEY)
   - `route_number` (VARCHAR(50) UNIQUE NOT NULL)
   - `route_name` (VARCHAR(150) NOT NULL)
   - `start_location` (VARCHAR(150) NOT NULL)
   - `end_location` (VARCHAR(150) NOT NULL)
   - `created_at` (TIMESTAMP WITH TIME ZONE)

4. **`bus_stops`**: Physical transit stations and shelters.
   - `id` (BIGSERIAL PRIMARY KEY)
   - `stop_name` (VARCHAR(150) NOT NULL)
   - `latitude` (DOUBLE PRECISION NOT NULL)
   - `longitude` (DOUBLE PRECISION NOT NULL)
   - `address` (VARCHAR(255))
   - `created_at` (TIMESTAMP WITH TIME ZONE)

5. **`route_stops`**: Ordered sequence of stops along a route.
   - `id` (BIGSERIAL PRIMARY KEY)
   - `route_id` (BIGINT REFERENCES routes(id) ON DELETE CASCADE)
   - `stop_id` (BIGINT REFERENCES bus_stops(id) ON DELETE CASCADE)
   - `stop_order` (INT NOT NULL)
   - *Constraints*: `UNIQUE(route_id, stop_order)`, `UNIQUE(route_id, stop_id)`

6. **`bus_routes`**: Assignment mapping of buses to active routes.
   - `id` (BIGSERIAL PRIMARY KEY)
   - `bus_id` (BIGINT REFERENCES buses(id) ON DELETE CASCADE)
   - `route_id` (BIGINT REFERENCES routes(id) ON DELETE CASCADE)
   - `assigned_at` (TIMESTAMP WITH TIME ZONE)
   - *Constraints*: `UNIQUE(bus_id, route_id)`

7. **`bus_schedules`**: Timetable arrival times at individual stops.
   - `id` (BIGSERIAL PRIMARY KEY)
   - `bus_id` (BIGINT REFERENCES buses(id) ON DELETE CASCADE)
   - `route_id` (BIGINT REFERENCES routes(id) ON DELETE CASCADE)
   - `stop_id` (BIGINT REFERENCES bus_stops(id) ON DELETE CASCADE)
   - `scheduled_arrival_time` (TIME NOT NULL)

8. **`bus_tracking`**: GPS location breadcrumbs and speed logs.
   - `id` (BIGSERIAL PRIMARY KEY)
   - `bus_id` (BIGINT REFERENCES buses(id) ON DELETE CASCADE)
   - `latitude` (DOUBLE PRECISION NOT NULL)
   - `longitude` (DOUBLE PRECISION NOT NULL)
   - `speed` (DOUBLE PRECISION NOT NULL DEFAULT 0.0)
   - `recorded_at` (TIMESTAMP WITH TIME ZONE)

---

## 6. Database Relationships

```
Route (1) ────< (N) Route Stops (N) >──── (1) Bus Stop
                          │
Bus (1) ──────< (N) Bus Routes (N) >───── (1) Route
                          │
Bus (1) ──────< (N) Bus Schedules (N) >── (1) Bus Stop
                          │
Bus (1) ──────< (N) Bus Tracking (GPS Breadcrumbs)
```

---

## 7. REST API Endpoints

### Bus APIs
| Method | Endpoint | Description | Status Code |
|---|---|---|---|
| `GET` | `/api/buses` | List all buses (optional `?status=ACTIVE`) | `200 OK` |
| `GET` | `/api/buses/{id}` | Get bus details by ID | `200 OK` |
| `POST` | `/api/buses` | Register new fleet vehicle | `201 CREATED` |
| `PUT` | `/api/buses/{id}` | Update bus details/status | `200 OK` |
| `DELETE` | `/api/buses/{id}` | Delete bus | `204 NO CONTENT` |
| `GET` | `/api/buses/{id}/location` | Get latest vehicle GPS location | `200 OK` |
| `GET` | `/api/buses/{id}/tracking` | Get GPS breadcrumbs history | `200 OK` |

### Route APIs
| Method | Endpoint | Description | Status Code |
|---|---|---|---|
| `GET` | `/api/routes` | List all transit routes | `200 OK` |
| `GET` | `/api/routes/{id}` | Get route by ID with ordered stops | `200 OK` |
| `POST` | `/api/routes` | Create a new route | `201 CREATED` |
| `PUT` | `/api/routes/{id}` | Update route details | `200 OK` |
| `DELETE` | `/api/routes/{id}` | Delete a route | `204 NO CONTENT` |
| `GET` | `/api/routes/{id}/stops` | Get ordered stop sequence for route | `200 OK` |
| `GET` | `/api/routes/{id}/buses` | Get all buses assigned to route | `200 OK` |
| `POST` | `/api/routes/{id}/stops` | Add a stop to route sequence | `201 CREATED` |
| `DELETE` | `/api/routes/{id}/stops/{stopId}` | Remove stop from route | `204 NO CONTENT` |

### Bus Stop APIs
| Method | Endpoint | Description | Status Code |
|---|---|---|---|
| `GET` | `/api/stops` | List all stops (optional `?search=Hub`) | `200 OK` |
| `GET` | `/api/stops/{id}` | Get stop details | `200 OK` |
| `POST` | `/api/stops` | Create a new bus stop | `201 CREATED` |
| `PUT` | `/api/stops/{id}` | Update bus stop | `200 OK` |
| `DELETE` | `/api/stops/{id}` | Delete bus stop | `204 NO CONTENT` |
| `GET` | `/api/stops/{stopId}/arrivals` | Get live & scheduled arrivals for stop | `200 OK` |

### Schedule APIs
| Method | Endpoint | Description | Status Code |
|---|---|---|---|
| `GET` | `/api/schedules` | List timetable schedules (filters: `busId`, `routeId`, `stopId`) | `200 OK` |
| `GET` | `/api/schedules/{id}` | Get schedule entry | `200 OK` |
| `POST` | `/api/schedules` | Create new schedule timetable entry | `201 CREATED` |
| `PUT` | `/api/schedules/{id}` | Update schedule entry | `200 OK` |
| `DELETE` | `/api/schedules/{id}` | Delete schedule entry | `204 NO CONTENT` |

### Tracking APIs
| Method | Endpoint | Description | Status Code |
|---|---|---|---|
| `POST` | `/api/tracking` | Record GPS ping and update bus location | `201 CREATED` |
| `GET` | `/api/tracking/buses/{busId}/location` | Get bus latest position | `200 OK` |
| `GET` | `/api/tracking/buses/{busId}` | Get bus breadcrumb log | `200 OK` |

---

## 8. Environment Variables

| Variable | Description | Default / Example |
|---|---|---|
| `DB_URL` | PostgreSQL JDBC Connection String | `jdbc:postgresql://db.<supabase-ref>.supabase.co:5432/postgres` |
| `DB_USERNAME` | PostgreSQL User | `postgres` |
| `DB_PASSWORD` | PostgreSQL Password | `your-db-password` |
| `SERVER_PORT` | Backend HTTP Port | `8080` |
| `CORS_ALLOWED_ORIGINS` | Permitted frontend origins | `http://localhost:5173,http://localhost:3000` |
| `VITE_API_BASE_URL` | Frontend API Target Base URL | `http://localhost:8080/api` |

---

## 9. Supabase PostgreSQL Setup Instructions

1. Log into your [Supabase Dashboard](https://supabase.com/dashboard) and create a new project.
2. Go to the **SQL Editor** tab in the Supabase sidebar.
3. Open and copy the contents of `database/schema.sql`. Paste and click **Run**.
4. Open and copy the contents of `database/seed.sql`. Paste and click **Run**.
5. Navigate to **Project Settings -> Database** to obtain your Connection String (URI / JDBC).
6. Set the connection credentials in your `.env` or system environment variables:
   ```bash
   DB_URL=jdbc:postgresql://db.<your-project-ref>.supabase.co:5432/postgres
   DB_USERNAME=postgres
   DB_PASSWORD=<your-db-password>
   ```

---

## 10. Backend Setup & Run Guide

### Prerequisites
- Java 17 or higher
- Apache Maven 3.8+ (or use IDE / system Maven)

### Running Spring Boot
```bash
# Navigate to backend directory
cd backend

# Option A: Run directly with Maven
mvn spring-boot:run

# Option B: Run with environment variables in PowerShell
$env:DB_URL="jdbc:postgresql://db.<ref>.supabase.co:5432/postgres"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your-password"
mvn spring-boot:run
```

The Spring Boot backend will initialize and listen on `http://localhost:8080`.

---

## 11. Frontend Setup & Run Guide

### Prerequisites
- Node.js 18+ and npm

### Running the React Frontend
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```

Open your browser to `http://localhost:5173`.

---

## 12. Sample API Requests

### 1. Retrieve all buses
```bash
curl -X GET http://localhost:8080/api/buses
```

### 2. Retrieve live arrivals for Stop 1
```bash
curl -X GET http://localhost:8080/api/stops/1/arrivals
```

### 3. Create a new Bus
```bash
curl -X POST http://localhost:8080/api/buses \
  -H "Content-Type: application/json" \
  -d '{
    "busNumber": "BUS-106",
    "registrationNumber": "METRO-NY-1006",
    "status": "ACTIVE",
    "currentLatitude": 40.7150,
    "currentLongitude": -74.0030
  }'
```

### 4. Record GPS Telemetry Ping
```bash
curl -X POST http://localhost:8080/api/tracking \
  -H "Content-Type: application/json" \
  -d '{
    "busId": 1,
    "latitude": 40.7160,
    "longitude": -74.0010,
    "speed": 34.5
  }'
```

---

## 13. Current Scope & Limitations (Phases 1-3)

- **Calculations**: Arrival times currently reflect configured timetables with live bus telemetry. Advanced Haversine ETA algorithms are scheduled for Phase 4.
- **Real-Time Streaming**: Uses polling REST requests; WebSocket STOMP real-time streaming is slated for Phase 5.
- **Authentication**: JWT authentication tokens and Role-Based Access Control (RBAC) are architected and will be activated in Phase 4.

---

## 14. Future Phases Roadmap

- **Phase 4**: Real-Time ETA Algorithm (Haversine distance calculation, traffic delay factors, remaining stop hops).
- **Phase 5**: Interactive Live Map (Leaflet / Mapbox GL live vehicle markers & route polyline overlays) & WebSocket notifications.
- **Phase 6**: Commuter mobile responsive alerts, QR code stop scans, and dispatcher analytics dashboard.
