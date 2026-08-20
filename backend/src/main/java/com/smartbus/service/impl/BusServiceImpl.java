package com.smartbus.service.impl;

import com.smartbus.dto.BusDTO;
import com.smartbus.dto.LocationDTO;
import com.smartbus.dto.TrackingDTO;
import com.smartbus.entity.Bus;
import com.smartbus.entity.BusRoute;
import com.smartbus.entity.BusTracking;
import com.smartbus.entity.Route;
import com.smartbus.entity.RouteStop;
import com.smartbus.exception.BadRequestException;
import com.smartbus.exception.ResourceNotFoundException;
import com.smartbus.repository.BusRepository;
import com.smartbus.repository.BusRouteRepository;
import com.smartbus.repository.BusTrackingRepository;
import com.smartbus.repository.RouteStopRepository;
import com.smartbus.service.BusService;
import com.smartbus.service.simulation.BusTrackingSimulationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class BusServiceImpl implements BusService {

    private final BusRepository busRepository;
    private final BusRouteRepository busRouteRepository;
    private final BusTrackingRepository busTrackingRepository;
    private final RouteStopRepository routeStopRepository;

    @Autowired(required = false)
    private BusTrackingSimulationService simulationService;

    public BusServiceImpl(BusRepository busRepository,
                           BusRouteRepository busRouteRepository,
                           BusTrackingRepository busTrackingRepository,
                           RouteStopRepository routeStopRepository) {
        this.busRepository = busRepository;
        this.busRouteRepository = busRouteRepository;
        this.busTrackingRepository = busTrackingRepository;
        this.routeStopRepository = routeStopRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusDTO> getAllBuses(String status) {
        List<Bus> buses;
        if (status != null && !status.trim().isEmpty()) {
            buses = busRepository.findByStatusIgnoreCase(status.trim());
        } else {
            buses = busRepository.findAll();
        }

        return buses.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public BusDTO getBusById(Long id) {
        Bus bus = busRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bus", "id", id));
        return convertToDTO(bus);
    }

    @Override
    public BusDTO createBus(BusDTO busDTO) {
        if (busRepository.existsByBusNumber(busDTO.getBusNumber())) {
            throw new BadRequestException("Bus with number '" + busDTO.getBusNumber() + "' already exists");
        }
        if (busRepository.existsByRegistrationNumber(busDTO.getRegistrationNumber())) {
            throw new BadRequestException("Bus with registration number '" + busDTO.getRegistrationNumber() + "' already exists");
        }

        Bus bus = new Bus();
        bus.setBusNumber(busDTO.getBusNumber());
        bus.setRegistrationNumber(busDTO.getRegistrationNumber());
        bus.setStatus(busDTO.getStatus() != null ? busDTO.getStatus().toUpperCase() : "ACTIVE");
        bus.setCurrentLatitude(busDTO.getCurrentLatitude());
        bus.setCurrentLongitude(busDTO.getCurrentLongitude());
        bus.setUpdatedAt(OffsetDateTime.now());

        Bus savedBus = busRepository.save(bus);
        return convertToDTO(savedBus);
    }

    @Override
    public BusDTO updateBus(Long id, BusDTO busDTO) {
        Bus bus = busRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bus", "id", id));

        if (!bus.getBusNumber().equalsIgnoreCase(busDTO.getBusNumber()) &&
                busRepository.existsByBusNumber(busDTO.getBusNumber())) {
            throw new BadRequestException("Bus with number '" + busDTO.getBusNumber() + "' already exists");
        }

        if (!bus.getRegistrationNumber().equalsIgnoreCase(busDTO.getRegistrationNumber()) &&
                busRepository.existsByRegistrationNumber(busDTO.getRegistrationNumber())) {
            throw new BadRequestException("Bus with registration number '" + busDTO.getRegistrationNumber() + "' already exists");
        }

        bus.setBusNumber(busDTO.getBusNumber());
        bus.setRegistrationNumber(busDTO.getRegistrationNumber());
        if (busDTO.getStatus() != null) {
            bus.setStatus(busDTO.getStatus().toUpperCase());
        }
        if (busDTO.getCurrentLatitude() != null) {
            bus.setCurrentLatitude(busDTO.getCurrentLatitude());
        }
        if (busDTO.getCurrentLongitude() != null) {
            bus.setCurrentLongitude(busDTO.getCurrentLongitude());
        }
        bus.setUpdatedAt(OffsetDateTime.now());

        Bus updatedBus = busRepository.save(bus);
        return convertToDTO(updatedBus);
    }

    @Override
    public void deleteBus(Long id) {
        if (!busRepository.existsById(id)) {
            throw new ResourceNotFoundException("Bus", "id", id);
        }
        busRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public LocationDTO getBusLocation(Long id) {
        Bus bus = busRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Bus", "id", id));

        Optional<BusTracking> latestTracking = busTrackingRepository.findFirstByBusIdOrderByRecordedAtDesc(id);
        Double speed = latestTracking.map(BusTracking::getSpeed).orElse(0.0);
        OffsetDateTime lastUpdated = latestTracking.map(BusTracking::getRecordedAt).orElse(bus.getUpdatedAt());

        Double lat = bus.getCurrentLatitude();
        Double lon = bus.getCurrentLongitude();
        if (lat == null && latestTracking.isPresent()) {
            lat = latestTracking.get().getLatitude();
            lon = latestTracking.get().getLongitude();
        }

        LocationDTO location = new LocationDTO(
                bus.getId(),
                bus.getBusNumber(),
                bus.getRegistrationNumber(),
                bus.getStatus(),
                lat,
                lon,
                speed,
                lastUpdated
        );

        // Resolve route information
        List<BusRoute> busRoutes = busRouteRepository.findByBusId(bus.getId());
        if (!busRoutes.isEmpty()) {
            Route route = busRoutes.get(0).getRoute();
            location.setRouteId(route.getId());
            location.setRouteNumber(route.getRouteNumber());
            location.setRouteName(route.getRouteName());

            // Resolve current stop and next stop
            if (simulationService != null) {
                location.setCurrentStop(simulationService.getCurrentStopName(bus.getId()));
                location.setNextStop(simulationService.getNextStopName(bus.getId()));
            }

            if (location.getCurrentStop() == null) {
                List<RouteStop> stops = routeStopRepository.findByRouteIdOrderByStopOrderAsc(route.getId());
                if (!stops.isEmpty()) {
                    location.setCurrentStop(stops.get(0).getStop().getStopName());
                    if (stops.size() > 1) {
                        location.setNextStop(stops.get(1).getStop().getStopName());
                    }
                }
            }
        }

        return location;
    }

    @Override
    @Transactional(readOnly = true)
    public List<TrackingDTO> getBusTrackingHistory(Long id) {
        if (!busRepository.existsById(id)) {
            throw new ResourceNotFoundException("Bus", "id", id);
        }

        List<BusTracking> trackingList = busTrackingRepository.findTop20ByBusIdOrderByRecordedAtDesc(id);
        return trackingList.stream().map(t -> new TrackingDTO(
                t.getId(),
                t.getBus().getId(),
                t.getBus().getBusNumber(),
                t.getLatitude(),
                t.getLongitude(),
                t.getSpeed(),
                t.getRecordedAt()
        )).collect(Collectors.toList());
    }

    private BusDTO convertToDTO(Bus bus) {
        BusDTO dto = new BusDTO(
                bus.getId(),
                bus.getBusNumber(),
                bus.getRegistrationNumber(),
                bus.getStatus(),
                bus.getCurrentLatitude(),
                bus.getCurrentLongitude(),
                bus.getUpdatedAt()
        );

        List<BusRoute> busRoutes = busRouteRepository.findByBusId(bus.getId());
        if (!busRoutes.isEmpty()) {
            BusRoute busRoute = busRoutes.get(0);
            dto.setAssignedRouteId(busRoute.getRoute().getId());
            dto.setAssignedRouteNumber(busRoute.getRoute().getRouteNumber());
            dto.setAssignedRouteName(busRoute.getRoute().getRouteName());
        }

        return dto;
    }
}
