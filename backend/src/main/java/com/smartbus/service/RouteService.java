package com.smartbus.service;

import com.smartbus.dto.BusDTO;
import com.smartbus.dto.RouteDTO;
import com.smartbus.dto.RouteStopDTO;

import java.util.List;

public interface RouteService {
    List<RouteDTO> getAllRoutes();
    RouteDTO getRouteById(Long id);
    RouteDTO createRoute(RouteDTO routeDTO);
    RouteDTO updateRoute(Long id, RouteDTO routeDTO);
    void deleteRoute(Long id);
    List<RouteStopDTO> getRouteStops(Long routeId);
    List<BusDTO> getRouteBuses(Long routeId);
    RouteStopDTO addStopToRoute(Long routeId, RouteStopDTO routeStopDTO);
    void removeStopFromRoute(Long routeId, Long stopId);
}
