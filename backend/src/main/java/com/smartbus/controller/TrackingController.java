package com.smartbus.controller;

import com.smartbus.dto.LocationDTO;
import com.smartbus.dto.TrackingDTO;
import com.smartbus.service.TrackingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class TrackingController {

    private final TrackingService trackingService;

    public TrackingController(TrackingService trackingService) {
        this.trackingService = trackingService;
    }

    @PostMapping("/tracking")
    public ResponseEntity<TrackingDTO> recordTracking(@Valid @RequestBody TrackingDTO trackingDTO) {
        TrackingDTO savedTracking = trackingService.recordTracking(trackingDTO);
        return new ResponseEntity<>(savedTracking, HttpStatus.CREATED);
    }

    @GetMapping("/tracking/buses/{busId}/location")
    public ResponseEntity<LocationDTO> getBusLocation(@PathVariable Long busId) {
        LocationDTO location = trackingService.getLatestLocation(busId);
        return ResponseEntity.ok(location);
    }

    @GetMapping("/tracking/buses/{busId}")
    public ResponseEntity<List<TrackingDTO>> getBusTracking(@PathVariable Long busId) {
        List<TrackingDTO> trackingHistory = trackingService.getTrackingHistory(busId);
        return ResponseEntity.ok(trackingHistory);
    }
}
