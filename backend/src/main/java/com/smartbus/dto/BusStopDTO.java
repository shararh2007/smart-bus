package com.smartbus.dto;

import jakarta.validation.constraints.*;
import java.time.OffsetDateTime;

public class BusStopDTO {

    private Long id;

    @NotBlank(message = "Stop name is required and cannot be blank")
    @Size(max = 150, message = "Stop name cannot exceed 150 characters")
    private String stopName;

    @NotNull(message = "Latitude is required")
    @DecimalMin(value = "-90.0", message = "Latitude must be between -90.0 and 90.0")
    @DecimalMax(value = "90.0", message = "Latitude must be between -90.0 and 90.0")
    private Double latitude;

    @NotNull(message = "Longitude is required")
    @DecimalMin(value = "-180.0", message = "Longitude must be between -180.0 and 180.0")
    @DecimalMax(value = "180.0", message = "Longitude must be between -180.0 and 180.0")
    private Double longitude;

    @Size(max = 255, message = "Address cannot exceed 255 characters")
    private String address;

    private OffsetDateTime createdAt;
    private Integer routesPassingCount;

    public BusStopDTO() {
    }

    public BusStopDTO(Long id, String stopName, Double latitude, Double longitude, String address, OffsetDateTime createdAt) {
        this.id = id;
        this.stopName = stopName;
        this.latitude = latitude;
        this.longitude = longitude;
        this.address = address;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStopName() {
        return stopName;
    }

    public void setStopName(String stopName) {
        this.stopName = stopName;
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

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public OffsetDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(OffsetDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public Integer getRoutesPassingCount() {
        return routesPassingCount;
    }

    public void setRoutesPassingCount(Integer routesPassingCount) {
        this.routesPassingCount = routesPassingCount;
    }
}
