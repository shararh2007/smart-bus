package com.smartbus.service;

import com.smartbus.dto.ArrivalDTO;
import java.time.LocalTime;
import java.time.OffsetDateTime;

public interface EtaService {

    /**
     * Calculates the great-circle distance between two GPS coordinates using the Haversine formula.
     *
     * @param lat1 Latitude of point 1 in decimal degrees
     * @param lon1 Longitude of point 1 in decimal degrees
     * @param lat2 Latitude of point 2 in decimal degrees
     * @param lon2 Longitude of point 2 in decimal degrees
     * @return Distance in kilometers (rounded to 2 decimal places)
     */
    double calculateDistanceKm(Double lat1, Double lon1, Double lat2, Double lon2);

    /**
     * Calculates the estimated travel time in minutes based on distance and speed.
     * Uses configurable fallback speed if the given speed is 0 or invalid.
     *
     * @param distanceKm Distance in kilometers
     * @param speedKmh Current speed in km/h
     * @return Estimated minutes (at least 1 if moving)
     */
    int calculateEtaMinutes(double distanceKm, Double speedKmh);

    /**
     * Formats an estimated arrival timestamp based on current time + ETA minutes.
     *
     * @param etaMinutes Estimated travel time in minutes
     * @return Formatted time string (HH:mm)
     */
    String calculateEstimatedArrivalTime(int etaMinutes);

    /**
     * Determines the operational arrival status (ARRIVING, APPROACHING, ON_TIME, DELAYED, NOT_AVAILABLE).
     *
     * @param etaMinutes Calculated ETA in minutes
     * @param busStatus Bus entity status (ACTIVE, MAINTENANCE, etc.)
     * @param hasValidGps Whether live GPS coordinates are available
     * @param scheduledTime Scheduled arrival time if known
     * @return Status string
     */
    String determineArrivalStatus(Integer etaMinutes, String busStatus, boolean hasValidGps, LocalTime scheduledTime);

    /**
     * Populates and enriches an ArrivalDTO with live calculations.
     */
    void enrichArrival(ArrivalDTO arrival, Double busLat, Double busLon, Double busSpeed,
                       Double stopLat, Double stopLon, LocalTime scheduledTime,
                       String busStatus, OffsetDateTime lastUpdated);
}
