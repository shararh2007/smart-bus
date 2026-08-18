package com.smartbus.controller;

import com.smartbus.dto.ArrivalDTO;
import com.smartbus.service.ArrivalService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/arrivals")
public class ArrivalController {

    private final ArrivalService arrivalService;

    public ArrivalController(ArrivalService arrivalService) {
        this.arrivalService = arrivalService;
    }

    @GetMapping("/{stopId}")
    public ResponseEntity<List<ArrivalDTO>> getArrivalsForStop(@PathVariable Long stopId) {
        List<ArrivalDTO> arrivals = arrivalService.getArrivalsForStop(stopId);
        return ResponseEntity.ok(arrivals);
    }
}
