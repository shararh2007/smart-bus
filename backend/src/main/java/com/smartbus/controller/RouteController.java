package com.smartbus.controller;

import com.smartbus.dto.BusDTO;
import com.smartbus.dto.RouteDTO;
import com.smartbus.dto.RouteStopDTO;
import com.smartbus.service.RouteService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/routes")
public class RouteController {

    private final RouteService routeService;

    public RouteController(RouteService routeService) {
        this.routeService = routeService;
    }

    @GetMapping
    public ResponseEntity<List<RouteDTO>> getAllRoutes() {
        List<RouteDTO> routes = routeService.getAllRoutes();
        return ResponseEntity.ok(routes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<RouteDTO> getRouteById(@PathVariable Long id) {
        RouteDTO route = routeService.getRouteById(id);
        return ResponseEntity.ok(route);
    }

    @PostMapping
    public ResponseEntity<RouteDTO> createRoute(@Valid @RequestBody RouteDTO routeDTO) {
        RouteDTO createdRoute = routeService.createRoute(routeDTO);
        return new ResponseEntity<>(createdRoute, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RouteDTO> updateRoute(@PathVariable Long id, @Valid @RequestBody RouteDTO routeDTO) {
        RouteDTO updatedRoute = routeService.updateRoute(id, routeDTO);
        return ResponseEntity.ok(updatedRoute);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRoute(@PathVariable Long id) {
        routeService.deleteRoute(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/stops")
    public ResponseEntity<List<RouteStopDTO>> getRouteStops(@PathVariable Long id) {
        List<RouteStopDTO> stops = routeService.getRouteStops(id);
        return ResponseEntity.ok(stops);
    }

    @GetMapping("/{id}/buses")
    public ResponseEntity<List<BusDTO>> getRouteBuses(@PathVariable Long id) {
        List<BusDTO> buses = routeService.getRouteBuses(id);
        return ResponseEntity.ok(buses);
    }

    @PostMapping("/{id}/stops")
    public ResponseEntity<RouteStopDTO> addStopToRoute(@PathVariable Long id, @Valid @RequestBody RouteStopDTO routeStopDTO) {
        RouteStopDTO addedStop = routeService.addStopToRoute(id, routeStopDTO);
        return new ResponseEntity<>(addedStop, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}/stops/{stopId}")
    public ResponseEntity<Void> removeStopFromRoute(@PathVariable Long id, @PathVariable Long stopId) {
        routeService.removeStopFromRoute(id, stopId);
        return ResponseEntity.noContent().build();
    }
}
