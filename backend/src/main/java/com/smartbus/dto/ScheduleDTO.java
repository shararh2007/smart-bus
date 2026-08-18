package com.smartbus.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.NotNull;
import java.time.LocalTime;

public class ScheduleDTO {

    private Long id;

    @NotNull(message = "Bus ID is required")
    private Long busId;

    private String busNumber;
    private String registrationNumber;

    @NotNull(message = "Route ID is required")
    private Long routeId;

    private String routeNumber;
    private String routeName;

    @NotNull(message = "Stop ID is required")
    private Long stopId;

    private String stopName;
    private String stopAddress;

    @NotNull(message = "Scheduled arrival time is required")
    @JsonFormat(pattern = "HH:mm:ss")
    private LocalTime scheduledArrivalTime;

    public ScheduleDTO() {
    }

    public ScheduleDTO(Long id, Long busId, String busNumber, Long routeId, String routeNumber, String routeName, Long stopId, String stopName, LocalTime scheduledArrivalTime) {
        this.id = id;
        this.busId = busId;
        this.busNumber = busNumber;
        this.routeId = routeId;
        this.routeNumber = routeNumber;
        this.routeName = routeName;
        this.stopId = stopId;
        this.stopName = stopName;
        this.scheduledArrivalTime = scheduledArrivalTime;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getBusId() {
        return busId;
    }

    public void setBusId(Long busId) {
        this.busId = busId;
    }

    public String getBusNumber() {
        return busNumber;
    }

    public void setBusNumber(String busNumber) {
        this.busNumber = busNumber;
    }

    public String getRegistrationNumber() {
        return registrationNumber;
    }

    public void setRegistrationNumber(String registrationNumber) {
        this.registrationNumber = registrationNumber;
    }

    public Long getRouteId() {
        return routeId;
    }

    public void setRouteId(Long routeId) {
        this.routeId = routeId;
    }

    public String getRouteNumber() {
        return routeNumber;
    }

    public void setRouteNumber(String routeNumber) {
        this.routeNumber = routeNumber;
    }

    public String getRouteName() {
        return routeName;
    }

    public void setRouteName(String routeName) {
        this.routeName = routeName;
    }

    public Long getStopId() {
        return stopId;
    }

    public void setStopId(Long stopId) {
        this.stopId = stopId;
    }

    public String getStopName() {
        return stopName;
    }

    public void setStopName(String stopName) {
        this.stopName = stopName;
    }

    public String getStopAddress() {
        return stopAddress;
    }

    public void setStopAddress(String stopAddress) {
        this.stopAddress = stopAddress;
    }

    public LocalTime getScheduledArrivalTime() {
        return scheduledArrivalTime;
    }

    public void setScheduledArrivalTime(LocalTime scheduledArrivalTime) {
        this.scheduledArrivalTime = scheduledArrivalTime;
    }
}
