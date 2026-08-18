package com.smartbus.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.OffsetDateTime;
import java.util.List;

public class RouteDTO {

    private Long id;

    @NotBlank(message = "Route number is required and cannot be blank")
    @Size(max = 50, message = "Route number cannot exceed 50 characters")
    private String routeNumber;

    @NotBlank(message = "Route name is required and cannot be blank")
    @Size(max = 150, message = "Route name cannot exceed 150 characters")
    private String routeName;

    @NotBlank(message = "Start location is required and cannot be blank")
    @Size(max = 150, message = "Start location cannot exceed 150 characters")
    private String startLocation;

    @NotBlank(message = "End location is required and cannot be blank")
    @Size(max = 150, message = "End location cannot exceed 150 characters")
    private String endLocation;

    private OffsetDateTime createdAt;
    private List<RouteStopDTO> stops;
    private Integer totalStops;
    private Integer activeBuses;

    public RouteDTO() {
    }

    public RouteDTO(Long id, String routeNumber, String routeName, String startLocation, String endLocation, OffsetDateTime createdAt) {
        this.id = id;
        this.routeNumber = routeNumber;
        this.routeName = routeName;
        this.startLocation = startLocation;
        this.endLocation = endLocation;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public String getStartLocation() {
        return startLocation;
    }

    public void setStartLocation(String startLocation) {
        this.startLocation = startLocation;
    }

    public String getEndLocation() {
        return endLocation;
    }

    public void setEndLocation(String endLocation) {
        this.endLocation = endLocation;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(OffsetDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<RouteStopDTO> getStops() {
        return stops;
    }

    public void setStops(List<RouteStopDTO> stops) {
        this.stops = stops;
    }

    public Integer getTotalStops() {
        return totalStops;
    }

    public void setTotalStops(Integer totalStops) {
        this.totalStops = totalStops;
    }

    public Integer getActiveBuses() {
        return activeBuses;
    }

    public void setActiveBuses(Integer activeBuses) {
        this.activeBuses = activeBuses;
    }
}
