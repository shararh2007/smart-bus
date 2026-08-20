package com.smartbus.service.simulation;

import com.smartbus.entity.Bus;
import com.smartbus.entity.BusRoute;
import com.smartbus.entity.BusStop;
import com.smartbus.entity.BusTracking;
import com.smartbus.entity.Route;
import com.smartbus.entity.RouteStop;
import com.smartbus.repository.BusRepository;
import com.smartbus.repository.BusRouteRepository;
import com.smartbus.repository.BusTrackingRepository;
import com.smartbus.repository.RouteStopRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
@ConditionalOnProperty(name = "bus.tracking.simulation.enabled", havingValue = "true", matchIfMissing = true)
public class BusTrackingSimulationService {

    private static final Logger log = LoggerFactory.getLogger(BusTrackingSimulationService.class);
    private static final Random RANDOM = new Random();

    private final BusRepository busRepository;
    private final BusRouteRepository busRouteRepository;
    private final RouteStopRepository routeStopRepository;
    private final BusTrackingRepository busTrackingRepository;

    private final Map<Long, BusSimulationState> simulationStates = new ConcurrentHashMap<>();

    public BusTrackingSimulationService(BusRepository busRepository,
                                        BusRouteRepository busRouteRepository,
                                        RouteStopRepository routeStopRepository,
                                        BusTrackingRepository busTrackingRepository) {
        this.busRepository = busRepository;
        this.busRouteRepository = busRouteRepository;
        this.routeStopRepository = routeStopRepository;
        this.busTrackingRepository = busTrackingRepository;
    }

    @Scheduled(fixedRateString = "${bus.tracking.interval-ms:5000}")
    @Transactional
    public void simulateBusMovement() {
        List<Bus> activeBuses = busRepository.findByStatusIgnoreCase("ACTIVE");
        if (activeBuses.isEmpty()) {
            return;
        }

        for (Bus bus : activeBuses) {
            try {
                updateBusSimulation(bus);
            } catch (Exception e) {
                log.error("Error simulating movement for bus {}: {}", bus.getBusNumber(), e.getMessage());
            }
        }
    }

    private void updateBusSimulation(Bus bus) {
        List<BusRoute> busRoutes = busRouteRepository.findByBusId(bus.getId());
        if (busRoutes.isEmpty()) {
            return;
        }

        Route route = busRoutes.get(0).getRoute();
        if (route == null) {
            return;
        }

        List<RouteStop> routeStops = routeStopRepository.findByRouteIdOrderByStopOrderAsc(route.getId());
        if (routeStops.size() < 2) {
            return;
        }

        List<BusStop> orderedStops = routeStops.stream()
                .map(RouteStop::getStop)
                .filter(stop -> stop != null && stop.getLatitude() != null && stop.getLongitude() != null)
                .collect(Collectors.toList());

        if (orderedStops.size() < 2) {
            return;
        }

        BusSimulationState state = simulationStates.computeIfAbsent(bus.getId(), id -> {
            BusSimulationState s = new BusSimulationState();
            s.setBusId(id);
            s.setRouteId(route.getId());
            s.setFromStopIndex(0);
            s.setToStopIndex(1);
            s.setProgress(0.0);
            s.setSpeed(28.0 + RANDOM.nextDouble() * 12.0); // 28 - 40 km/h
            return s;
        });

        // Ensure state points to correct stops range
        int fromIdx = state.getFromStopIndex() % orderedStops.size();
        int toIdx = state.getToStopIndex() % orderedStops.size();

        BusStop fromStop = orderedStops.get(fromIdx);
        BusStop toStop = orderedStops.get(toIdx);

        // Coordinate linear interpolation between stops
        double progress = state.getProgress();
        double currentLat = fromStop.getLatitude() + progress * (toStop.getLatitude() - fromStop.getLatitude());
        double currentLon = fromStop.getLongitude() + progress * (toStop.getLongitude() - fromStop.getLongitude());

        // Dynamic speed simulation
        double speed = 25.0 + (RANDOM.nextDouble() * 18.0); // 25 - 43 km/h
        if (progress <= 0.05 || progress >= 0.95) {
            speed = 8.0 + RANDOM.nextDouble() * 7.0; // slowing down near stop
        }
        speed = Math.round(speed * 10.0) / 10.0;
        state.setSpeed(speed);

        // Advance progress step (approx 5 steps between consecutive stops = ~25s per segment)
        double nextProgress = progress + 0.20;
        if (nextProgress >= 1.0) {
            // Reached next stop, proceed to subsequent stop (loop back to 0 if at end)
            int nextFrom = toIdx;
            int nextTo = (toIdx + 1) % orderedStops.size();
            state.setFromStopIndex(nextFrom);
            state.setToStopIndex(nextTo);
            state.setProgress(0.0);
        } else {
            state.setProgress(nextProgress);
        }

        // Update Bus entity
        bus.setCurrentLatitude(currentLat);
        bus.setCurrentLongitude(currentLon);
        bus.setUpdatedAt(OffsetDateTime.now());
        busRepository.save(bus);

        // Record tracking breadcrumb in bus_tracking table
        BusTracking tracking = new BusTracking(bus, currentLat, currentLon, speed, OffsetDateTime.now());
        busTrackingRepository.save(tracking);
    }

    public BusSimulationState getSimulationState(Long busId) {
        return simulationStates.get(busId);
    }

    public String getCurrentStopName(Long busId) {
        BusSimulationState state = simulationStates.get(busId);
        if (state == null) return null;

        List<RouteStop> routeStops = routeStopRepository.findByRouteIdOrderByStopOrderAsc(state.getRouteId());
        if (state.getFromStopIndex() < routeStops.size()) {
            BusStop stop = routeStops.get(state.getFromStopIndex()).getStop();
            return stop != null ? stop.getStopName() : null;
        }
        return null;
    }

    public String getNextStopName(Long busId) {
        BusSimulationState state = simulationStates.get(busId);
        if (state == null) return null;

        List<RouteStop> routeStops = routeStopRepository.findByRouteIdOrderByStopOrderAsc(state.getRouteId());
        if (state.getToStopIndex() < routeStops.size()) {
            BusStop stop = routeStops.get(state.getToStopIndex()).getStop();
            return stop != null ? stop.getStopName() : null;
        }
        return null;
    }

    public static class BusSimulationState {
        private Long busId;
        private Long routeId;
        private int fromStopIndex;
        private int toStopIndex;
        private double progress;
        private double speed;

        public Long getBusId() {
            return busId;
        }

        public void setBusId(Long busId) {
            this.busId = busId;
        }

        public Long getRouteId() {
            return routeId;
        }

        public void setRouteId(Long routeId) {
            this.routeId = routeId;
        }

        public int getFromStopIndex() {
            return fromStopIndex;
        }

        public void setFromStopIndex(int fromStopIndex) {
            this.fromStopIndex = fromStopIndex;
        }

        public int getToStopIndex() {
            return toStopIndex;
        }

        public void setToStopIndex(int toStopIndex) {
            this.toStopIndex = toStopIndex;
        }

        public double getProgress() {
            return progress;
        }

        public void setProgress(double progress) {
            this.progress = progress;
        }

        public double getSpeed() {
            return speed;
        }

        public void setSpeed(double speed) {
            this.speed = speed;
        }
    }
}
