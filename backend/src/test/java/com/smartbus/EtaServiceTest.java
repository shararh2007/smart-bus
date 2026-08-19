package com.smartbus;

import com.smartbus.service.impl.EtaServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.LocalTime;

import static org.junit.jupiter.api.Assertions.*;

class EtaServiceTest {

    private EtaServiceImpl etaService;

    @BeforeEach
    void setUp() {
        etaService = new EtaServiceImpl();
        ReflectionTestUtils.setField(etaService, "defaultSpeedKmh", 25.0);
        ReflectionTestUtils.setField(etaService, "arrivingThresholdMins", 1);
        ReflectionTestUtils.setField(etaService, "approachingThresholdMins", 5);
    }

    @Test
    void testHaversineDistanceCalculation() {
        // Central Metro Hub (40.712776, -74.005974) to Civic Center Plaza (40.715123, -74.002845)
        double distance = etaService.calculateDistanceKm(40.712776, -74.005974, 40.715123, -74.002845);
        assertTrue(distance > 0.1 && distance < 0.5, "Distance between nearby stops should be ~0.36 km, got: " + distance);
    }

    @Test
    void testEtaCalculationWithSpeed() {
        // 5 km at 30 km/h = (5 / 30) * 60 = 10 minutes
        int eta = etaService.calculateEtaMinutes(5.0, 30.0);
        assertEquals(10, eta);
    }

    @Test
    void testEtaCalculationWithFallbackSpeed() {
        // 5 km at 0 km/h (fallback to 25 km/h) = (5 / 25) * 60 = 12 minutes
        int eta = etaService.calculateEtaMinutes(5.0, 0.0);
        assertEquals(12, eta);
    }

    @Test
    void testStatusDetermination() {
        // ETA <= 1 -> ARRIVING
        assertEquals("ARRIVING", etaService.determineArrivalStatus(1, "ACTIVE", true, null));
        // ETA <= 5 -> APPROACHING
        assertEquals("APPROACHING", etaService.determineArrivalStatus(4, "ACTIVE", true, null));
        // ETA > 5 -> ON_TIME
        assertEquals("ON_TIME", etaService.determineArrivalStatus(12, "ACTIVE", true, null));
        // Missing GPS -> NOT_AVAILABLE
        assertEquals("NOT_AVAILABLE", etaService.determineArrivalStatus(null, "ACTIVE", false, null));
        // Maintenance -> NOT_AVAILABLE
        assertEquals("NOT_AVAILABLE", etaService.determineArrivalStatus(3, "MAINTENANCE", true, null));
    }
}
