package com.smartbus.controller;

import com.smartbus.dto.BusDTO;
import com.smartbus.dto.LocationDTO;
import com.smartbus.dto.TrackingDTO;
import com.smartbus.service.BusService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/buses")
public class BusController {

    private final BusService busService;

    public BusController(BusService busService) {
        this.busService = busService;
    }

    @GetMapping
    public ResponseEntity<List<BusDTO>> getAllBuses(@RequestParam(required = false) String status) {
        List<BusDTO> buses = busService.getAllBuses(status);
        return ResponseEntity.ok(buses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<BusDTO> getBusById(@PathVariable Long id) {
        BusDTO bus = busService.getBusById(id);
        return ResponseEntity.ok(bus);
    }

    @PostMapping
    public ResponseEntity<BusDTO> createBus(@Valid @RequestBody BusDTO busDTO) {
        BusDTO createdBus = busService.createBus(busDTO);
        return new ResponseEntity<>(createdBus, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BusDTO> updateBus(@PathVariable Long id, @Valid @RequestBody BusDTO busDTO) {
        BusDTO updatedBus = busService.updateBus(id, busDTO);
        return ResponseEntity.ok(updatedBus);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBus(@PathVariable Long id) {
        busService.deleteBus(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/location")
    public ResponseEntity<LocationDTO> getBusLocation(@PathVariable Long id) {
        LocationDTO location = busService.getBusLocation(id);
        return ResponseEntity.ok(location);
    }

    @GetMapping("/{id}/tracking")
    public ResponseEntity<List<TrackingDTO>> getBusTrackingHistory(@PathVariable Long id) {
        List<TrackingDTO> history = busService.getBusTrackingHistory(id);
        return ResponseEntity.ok(history);
    }
}
