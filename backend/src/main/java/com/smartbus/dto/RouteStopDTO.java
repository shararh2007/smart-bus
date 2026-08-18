package com.smartbus.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class RouteStopDTO {

    private Long id;

    @NotNull(message = "Route ID is required")
    private Long routeId;

    @NotNull(message = "Stop ID is required")
    private Long stopId;

    private String stopName;
    private String stopAddress;
    private Double latitude;
    private Double longitude;

    @NotNull(message = "Stop order is required")
    @Min(value = 1, message = "Stop order must be at least 1")
    private Integer stopOrder;

    public RouteStopDTO() {
    }

    public RouteStopDTO(Long id, Long routeId, Long stopId, String stopName, String stopAddress, Double latitude, Double longitude, Integer stopOrder) {
        this.id = id;
        this.routeId = routeId;
        this.stopId = stopId;
        this.stopName = stopName;
        this.stopAddress = stopAddress;
        this.latitude = latitude;
        this.longitude = longitude;
        this.stopOrder = stopOrder;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getRouteId() {
        return routeId;
    }

    public void setRouteId(Long routeId) {
        this.routeId = routeId;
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

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public Integer getStopOrder() {
        return stopOrder;
    }

    public void setStopOrder(Integer stopOrder) {
        this.stopOrder = stopOrder;
    }
}
