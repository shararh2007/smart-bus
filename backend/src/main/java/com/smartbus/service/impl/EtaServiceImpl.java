package com.smartbus.service.impl;

import com.smartbus.dto.ArrivalDTO;
import com.smartbus.service.EtaService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalTime;
import java.time.OffsetDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class EtaServiceImpl implements EtaService {

    private static final double EARTH_RADIUS_KM = 6371.0;
    private static final DateTimeFormatter TIME_FORMATTER = DateTimeFormatter.ofPattern("HH:mm");

    @Value("${eta.default-speed-kmh:25.0}")
    private double defaultSpeedKmh;

    @Value("${eta.status.arriving-threshold-mins:1}")
    private int arrivingThresholdMins;

    @Value("${eta.status.approaching-threshold-mins:5}")
    private int approachingThresholdMins;

    @Override
    public double calculateDistanceKm(Double lat1, Double lon1, Double lat2, Double lon2) {
        if (lat1 == null || lon1 == null || lat2 == null || lon2 == null) {
            return 0.0;
        }

        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);

        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        double distance = EARTH_RADIUS_KM * c;

        return Math.round(distance * 100.0) / 100.0;
    }

    @Override
    public int calculateEtaMinutes(double distanceKm, Double speedKmh) {
        double effectiveSpeed = (speedKmh != null && speedKmh > 0.0) ? speedKmh : defaultSpeedKmh;
        if (effectiveSpeed <= 0.0) {
            effectiveSpeed = 25.0;
        }

        if (distanceKm <= 0.05) {
            return 0;
        }

        double hours = distanceKm / effectiveSpeed;
        int minutes = (int) Math.round(hours * 60.0);
        return Math.max(1, minutes);
    }

    @Override
    public String calculateEstimatedArrivalTime(int etaMinutes) {
        LocalTime estimated = LocalTime.now().plusMinutes(etaMinutes);
        return estimated.format(TIME_FORMATTER);
    }

    @Override
    public String determineArrivalStatus(Integer etaMinutes, String busStatus, boolean hasValidGps, LocalTime scheduledTime) {
        if (!hasValidGps || etaMinutes == null) {
            return "NOT_AVAILABLE";
        }

        if (busStatus != null && ("MAINTENANCE".equalsIgnoreCase(busStatus) || "INACTIVE".equalsIgnoreCase(busStatus))) {
            return "NOT_AVAILABLE";
        }

        if (scheduledTime != null) {
            LocalTime now = LocalTime.now();
            if (now.isAfter(scheduledTime.plusMinutes(5))) {
                return "DELAYED";
            }
        }

        if (etaMinutes <= arrivingThresholdMins) {
            return "ARRIVING";
        } else if (etaMinutes <= approachingThresholdMins) {
            return "APPROACHING";
        } else {
            return "ON_TIME";
        }
    }

    @Override
    public void enrichArrival(ArrivalDTO arrival, Double busLat, Double busLon, Double busSpeed,
                              Double stopLat, Double stopLon, LocalTime scheduledTime,
                              String busStatus, OffsetDateTime lastUpdated) {
        boolean hasValidGps = (busLat != null && busLon != null && stopLat != null && stopLon != null);

        arrival.setCurrentLatitude(busLat);
        arrival.setCurrentLongitude(busLon);
        arrival.setCurrentSpeed(busSpeed != null ? busSpeed : 0.0);
        arrival.setSpeedKmh(busSpeed != null ? busSpeed : 0.0);
        arrival.setLastUpdated(lastUpdated);

        if (hasValidGps) {
            double distance = calculateDistanceKm(busLat, busLon, stopLat, stopLon);
            int etaMins = calculateEtaMinutes(distance, busSpeed);
            String etaTime = calculateEstimatedArrivalTime(etaMins);
            String status = determineArrivalStatus(etaMins, busStatus, true, scheduledTime);

            arrival.setDistanceKm(distance);
            arrival.setEstimatedArrivalMinutes(etaMins);
            arrival.setEstimatedArrivalTime(etaTime);
            arrival.setStatus(status);

            switch (status) {
                case "ARRIVING" -> arrival.setStatusMessage("Bus is arriving at the stop (" + distance + " km away)");
                case "APPROACHING" -> arrival.setStatusMessage("Approaching — estimated in " + etaMins + " mins");
                case "ON_TIME" -> arrival.setStatusMessage("On time — estimated in " + etaMins + " mins (" + etaTime + ")");
                case "DELAYED" -> arrival.setStatusMessage("Running behind schedule — ETA " + etaMins + " mins");
                default -> arrival.setStatusMessage("Live tracking active");
            }
        } else {
            arrival.setDistanceKm(null);
            arrival.setEstimatedArrivalMinutes(null);
            arrival.setEstimatedArrivalTime(scheduledTime != null ? scheduledTime.format(TIME_FORMATTER) : null);
            arrival.setStatus("NOT_AVAILABLE");
            arrival.setStatusMessage("GPS tracking information currently unavailable");
        }
    }
}
