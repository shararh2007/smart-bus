package com.smartbus.controller;

import com.smartbus.dto.ArrivalDTO;
import com.smartbus.dto.BusStopDTO;
import com.smartbus.service.ArrivalService;
import com.smartbus.service.BusStopService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stops")
public class BusStopController {

    private final BusStopService busStopService;
    private final ArrivalService arrivalService;

    public BusStopController(BusStopService busStopService, ArrivalService arrivalService) {
        this.busStopService = busStopService;
        this.arrivalService = arrivalService;
    }

    @GetMapping
    public ResponseEntity<List<BusStopDTO>> getAllStops(@RequestParam(required = false) String search) {
        List<BusStopDTO> stops = busStopService.getAllStops(search);
        return ResponseEntity.ok(stops);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BusStopDTO> getStopById(@PathVariable Long id) {
        BusStopDTO stop = busStopService.getStopById(id);
        return ResponseEntity.ok(stop);
    }

    @PostMapping
    public ResponseEntity<BusStopDTO> createStop(@Valid @RequestBody BusStopDTO stopDTO) {
        BusStopDTO createdStop = busStopService.createStop(stopDTO);
        return new ResponseEntity<>(createdStop, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BusStopDTO> updateStop(@PathVariable Long id, @Valid @RequestBody BusStopDTO stopDTO) {
        BusStopDTO updatedStop = busStopService.updateStop(id, stopDTO);
        return ResponseEntity.ok(updatedStop);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStop(@PathVariable Long id) {
        busStopService.deleteStop(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{stopId}/arrivals")
    public ResponseEntity<List<ArrivalDTO>> getStopArrivals(@PathVariable Long stopId) {
        List<ArrivalDTO> arrivals = arrivalService.getArrivalsForStop(stopId);
        return ResponseEntity.ok(arrivals);
    }
}
