package com.smartbus.service.impl;

import com.smartbus.dto.BusDTO;
import com.smartbus.dto.RouteDTO;
import com.smartbus.dto.RouteStopDTO;
import com.smartbus.entity.Bus;
import com.smartbus.entity.BusRoute;
import com.smartbus.entity.BusStop;
import com.smartbus.entity.Route;
import com.smartbus.entity.RouteStop;
import com.smartbus.exception.BadRequestException;
import com.smartbus.exception.ResourceNotFoundException;
import com.smartbus.repository.BusRepository;
import com.smartbus.repository.BusRouteRepository;
import com.smartbus.repository.BusStopRepository;
import com.smartbus.repository.RouteRepository;
import com.smartbus.repository.RouteStopRepository;
import com.smartbus.service.RouteService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class RouteServiceImpl implements RouteService {

    private final RouteRepository routeRepository;
    private final RouteStopRepository routeStopRepository;
    private final BusRouteRepository busRouteRepository;
    private final BusStopRepository busStopRepository;
    private final BusRepository busRepository;

    public RouteServiceImpl(RouteRepository routeRepository,
                            RouteStopRepository routeStopRepository,
                            BusRouteRepository busRouteRepository,
                            BusStopRepository busStopRepository,
                            BusRepository busRepository) {
        this.routeRepository = routeRepository;
        this.routeStopRepository = routeStopRepository;
        this.busRouteRepository = busRouteRepository;
        this.busStopRepository = busStopRepository;
        this.busRepository = busRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<RouteDTO> getAllRoutes() {
        List<Route> routes = routeRepository.findAll();
        return routes.stream()
                .map(this::convertToSummaryDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public RouteDTO getRouteById(Long id) {
        Route route = routeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Route", "id", id));
        
        RouteDTO dto = convertToSummaryDTO(route);
        dto.setStops(getRouteStops(id));
        return dto;
    }

    @Override
    public RouteDTO createRoute(RouteDTO routeDTO) {
        if (routeRepository.existsByRouteNumber(routeDTO.getRouteNumber())) {
            throw new BadRequestException("Route with number '" + routeDTO.getRouteNumber() + "' already exists");
        }

        Route route = new Route();
        route.setRouteNumber(routeDTO.getRouteNumber());
        route.setRouteName(routeDTO.getRouteName());
        route.setStartLocation(routeDTO.getStartLocation());
        route.setEndLocation(routeDTO.getEndLocation());

        Route savedRoute = routeRepository.save(route);
        return convertToSummaryDTO(savedRoute);
    }

    @Override
    public RouteDTO updateRoute(Long id, RouteDTO routeDTO) {
        Route route = routeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Route", "id", id));

        if (!route.getRouteNumber().equalsIgnoreCase(routeDTO.getRouteNumber()) &&
                routeRepository.existsByRouteNumber(routeDTO.getRouteNumber())) {
            throw new BadRequestException("Route with number '" + routeDTO.getRouteNumber() + "' already exists");
        }

        route.setRouteNumber(routeDTO.getRouteNumber());
        route.setRouteName(routeDTO.getRouteName());
        route.setStartLocation(routeDTO.getStartLocation());
        route.setEndLocation(routeDTO.getEndLocation());

        Route updatedRoute = routeRepository.save(route);
        return convertToSummaryDTO(updatedRoute);
    }

    @Override
    public void deleteRoute(Long id) {
        if (!routeRepository.existsById(id)) {
            throw new ResourceNotFoundException("Route", "id", id);
        }
        routeRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<RouteStopDTO> getRouteStops(Long routeId) {
        if (!routeRepository.existsById(routeId)) {
            throw new ResourceNotFoundException("Route", "id", routeId);
        }

        List<RouteStop> routeStops = routeStopRepository.findByRouteIdOrderByStopOrderAsc(routeId);
        return routeStops.stream().map(rs -> new RouteStopDTO(
                rs.getId(),
                rs.getRoute().getId(),
                rs.getStop().getId(),
                rs.getStop().getStopName(),
                rs.getStop().getAddress(),
                rs.getStop().getLatitude(),
                rs.getStop().getLongitude(),
                rs.getStopOrder()
        )).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusDTO> getRouteBuses(Long routeId) {
        if (!routeRepository.existsById(routeId)) {
            throw new ResourceNotFoundException("Route", "id", routeId);
        }

        List<BusRoute> busRoutes = busRouteRepository.findByRouteId(routeId);
        return busRoutes.stream().map(br -> {
            Bus b = br.getBus();
            BusDTO busDto = new BusDTO(
                    b.getId(),
                    b.getBusNumber(),
                    b.getRegistrationNumber(),
                    b.getStatus(),
                    b.getCurrentLatitude(),
                    b.getCurrentLongitude(),
                    b.getUpdatedAt()
            );
            busDto.setAssignedRouteId(routeId);
            busDto.setAssignedRouteNumber(br.getRoute().getRouteNumber());
            busDto.setAssignedRouteName(br.getRoute().getRouteName());
            return busDto;
        }).collect(Collectors.toList());
    }

    @Override
    public RouteStopDTO addStopToRoute(Long routeId, RouteStopDTO routeStopDTO) {
        Route route = routeRepository.findById(routeId)
                .orElseThrow(() -> new ResourceNotFoundException("Route", "id", routeId));
        BusStop stop = busStopRepository.findById(routeStopDTO.getStopId())
                .orElseThrow(() -> new ResourceNotFoundException("BusStop", "id", routeStopDTO.getStopId()));

        RouteStop routeStop = new RouteStop(route, stop, routeStopDTO.getStopOrder());
        RouteStop saved = routeStopRepository.save(routeStop);

        return new RouteStopDTO(
                saved.getId(),
                saved.getRoute().getId(),
                saved.getStop().getId(),
                saved.getStop().getStopName(),
                saved.getStop().getAddress(),
                saved.getStop().getLatitude(),
                saved.getStop().getLongitude(),
                saved.getStopOrder()
        );
    }

    @Override
    public void removeStopFromRoute(Long routeId, Long stopId) {
        RouteStop routeStop = routeStopRepository.findByRouteIdAndStopId(routeId, stopId)
                .orElseThrow(() -> new ResourceNotFoundException("RouteStop mapping not found for route " + routeId + " and stop " + stopId));
        routeStopRepository.delete(routeStop);
    }

    private RouteDTO convertToSummaryDTO(Route route) {
        RouteDTO dto = new RouteDTO(
                route.getId(),
                route.getRouteNumber(),
                route.getRouteName(),
                route.getStartLocation(),
                route.getEndLocation(),
                route.getCreatedAt()
        );

        List<RouteStop> stops = routeStopRepository.findByRouteId(route.getId());
        dto.setTotalStops(stops.size());

        List<BusRoute> busRoutes = busRouteRepository.findByRouteId(route.getId());
        long activeBuses = busRoutes.stream()
                .filter(br -> "ACTIVE".equalsIgnoreCase(br.getBus().getStatus()))
                .count();
        dto.setActiveBuses((int) activeBuses);

        return dto;
    }
}
