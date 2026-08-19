package com.smartbus.service.impl;

import com.smartbus.dto.ArrivalDTO;
import com.smartbus.entity.*;
import com.smartbus.exception.ResourceNotFoundException;
import com.smartbus.repository.*;
import com.smartbus.service.ArrivalService;
import com.smartbus.service.EtaService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.time.OffsetDateTime;
import java.util.*;

@Service
@Transactional(readOnly = true)
public class ArrivalServiceImpl implements ArrivalService {

    private final BusStopRepository busStopRepository;
    private final RouteStopRepository routeStopRepository;
    private final BusRouteRepository busRouteRepository;
    private final BusScheduleRepository busScheduleRepository;
    private final BusTrackingRepository busTrackingRepository;
    private final EtaService etaService;

    public ArrivalServiceImpl(BusStopRepository busStopRepository,
                              RouteStopRepository routeStopRepository,
                              BusRouteRepository busRouteRepository,
                              BusScheduleRepository busScheduleRepository,
                              BusTrackingRepository busTrackingRepository,
                              EtaService etaService) {
        this.busStopRepository = busStopRepository;
        this.routeStopRepository = routeStopRepository;
        this.busRouteRepository = busRouteRepository;
        this.busScheduleRepository = busScheduleRepository;
        this.busTrackingRepository = busTrackingRepository;
        this.etaService = etaService;
    }

    @Override
    public List<ArrivalDTO> getArrivalsForStop(Long stopId) {
        BusStop stop = busStopRepository.findById(stopId)
                .orElseThrow(() -> new ResourceNotFoundException("BusStop", "id", stopId));

        // 1. Find all routes serving this stop
        List<RouteStop> routeStops = routeStopRepository.findByStopId(stopId);
        List<ArrivalDTO> arrivals = new ArrayList<>();
        Set<String> processedBusRouteKeys = new HashSet<>();

        for (RouteStop routeStop : routeStops) {
            Route route = routeStop.getRoute();
            if (route == null) continue;

            // 2. Find all buses assigned to this route
            List<BusRoute> busRoutes = busRouteRepository.findByRouteId(route.getId());
            for (BusRoute busRoute : busRoutes) {
                Bus bus = busRoute.getBus();
                if (bus == null) continue;

                String uniqueKey = bus.getId() + "-" + route.getId();
                if (processedBusRouteKeys.contains(uniqueKey)) {
                    continue;
                }
                processedBusRouteKeys.add(uniqueKey);

                ArrivalDTO arrival = createArrivalDTO(stop, route, bus);
                arrivals.add(arrival);
            }
        }

        // 3. Check for any scheduled arrivals not covered by bus_routes table
        List<BusSchedule> schedules = busScheduleRepository.findByStopIdOrderByScheduledArrivalTimeAsc(stopId);
        for (BusSchedule schedule : schedules) {
            Bus bus = schedule.getBus();
            Route route = schedule.getRoute();
            if (bus == null || route == null) continue;

            String uniqueKey = bus.getId() + "-" + route.getId();
            if (!processedBusRouteKeys.contains(uniqueKey)) {
                processedBusRouteKeys.add(uniqueKey);
                ArrivalDTO arrival = createArrivalDTO(stop, route, bus);
                arrival.setScheduledArrivalTime(schedule.getScheduledArrivalTime());
                arrivals.add(arrival);
            }
        }

        // 4. Sort arrivals by estimatedArrivalMinutes ascending (nulls last)
        arrivals.sort((a, b) -> {
            if (a.getEstimatedArrivalMinutes() == null && b.getEstimatedArrivalMinutes() == null) {
                return 0;
            }
            if (a.getEstimatedArrivalMinutes() == null) {
                return 1;
            }
            if (b.getEstimatedArrivalMinutes() == null) {
                return -1;
            }
            return Integer.compare(a.getEstimatedArrivalMinutes(), b.getEstimatedArrivalMinutes());
        });

        return arrivals;
    }

    private ArrivalDTO createArrivalDTO(BusStop stop, Route route, Bus bus) {
        ArrivalDTO arrival = new ArrivalDTO();
        arrival.setStopId(stop.getId());
        arrival.setStopName(stop.getStopName());
        arrival.setStopAddress(stop.getAddress());

        arrival.setBusId(bus.getId());
        arrival.setBusNumber(bus.getBusNumber());
        arrival.setRegistrationNumber(bus.getRegistrationNumber());
        arrival.setBusStatus(bus.getStatus());

        arrival.setRouteId(route.getId());
        arrival.setRouteNumber(route.getRouteNumber());
        arrival.setRouteName(route.getRouteName());
        arrival.setDestination(route.getEndLocation());

        // Find scheduled arrival time if available
        List<BusSchedule> busSchedules = busScheduleRepository.findByBusId(bus.getId());
        LocalTime scheduledTime = null;
        for (BusSchedule s : busSchedules) {
            if (s.getStop() != null && Objects.equals(s.getStop().getId(), stop.getId())
                    && s.getRoute() != null && Objects.equals(s.getRoute().getId(), route.getId())) {
                scheduledTime = s.getScheduledArrivalTime();
                break;
            }
        }
        arrival.setScheduledArrivalTime(scheduledTime);

        // Fetch latest GPS tracking position
        Optional<BusTracking> latestTracking = busTrackingRepository.findFirstByBusIdOrderByRecordedAtDesc(bus.getId());
        Double busLat = bus.getCurrentLatitude();
        Double busLon = bus.getCurrentLongitude();
        Double busSpeed = 0.0;
        OffsetDateTime lastUpdated = bus.getUpdatedAt();

        if (latestTracking.isPresent()) {
            BusTracking track = latestTracking.get();
            busLat = track.getLatitude();
            busLon = track.getLongitude();
            busSpeed = track.getSpeed();
            lastUpdated = track.getRecordedAt();
        }

        // Calculate Haversine distance, ETA, and status
        etaService.enrichArrival(
                arrival,
                busLat,
                busLon,
                busSpeed,
                stop.getLatitude(),
                stop.getLongitude(),
                scheduledTime,
                bus.getStatus(),
                lastUpdated
        );

        return arrival;
    }
}
