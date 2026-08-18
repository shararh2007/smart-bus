package com.smartbus.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.OffsetDateTime;

public class BusDTO {

    private Long id;

    @NotBlank(message = "Bus number is required and cannot be blank")
    @Size(max = 50, message = "Bus number cannot exceed 50 characters")
    private String busNumber;

    @NotBlank(message = "Registration number is required and cannot be blank")
    @Size(max = 50, message = "Registration number cannot exceed 50 characters")
    private String registrationNumber;

    @Pattern(regexp = "^(ACTIVE|INACTIVE|MAINTENANCE)$", message = "Status must be ACTIVE, INACTIVE, or MAINTENANCE")
    private String status = "ACTIVE";

    private Double currentLatitude;
    private Double currentLongitude;
    private OffsetDateTime updatedAt;
    
    // Optional assigned route information
    private Long assignedRouteId;
    private String assignedRouteNumber;
    private String assignedRouteName;

    public BusDTO() {
    }

    public BusDTO(Long id, String busNumber, String registrationNumber, String status, Double currentLatitude, Double currentLongitude, OffsetDateTime updatedAt) {
        this.id = id;
        this.busNumber = busNumber;
        this.registrationNumber = registrationNumber;
        this.status = status;
        this.currentLatitude = currentLatitude;
        this.currentLongitude = currentLongitude;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Double getCurrentLatitude() {
        return currentLatitude;
    }

    public void setCurrentLatitude(Double currentLatitude) {
        this.currentLatitude = currentLatitude;
    }

    public Double getCurrentLongitude() {
        return currentLongitude;
    }

    public void setCurrentLongitude(Double currentLongitude) {
        this.currentLongitude = currentLongitude;
    }

    public OffsetDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(OffsetDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public Long getAssignedRouteId() {
        return assignedRouteId;
    }

    public void setAssignedRouteId(Long assignedRouteId) {
        this.assignedRouteId = assignedRouteId;
    }

    public String getAssignedRouteNumber() {
        return assignedRouteNumber;
    }

    public void setAssignedRouteNumber(String assignedRouteNumber) {
        this.assignedRouteNumber = assignedRouteNumber;
    }

    public String getAssignedRouteName() {
        return assignedRouteName;
    }

    public void setAssignedRouteName(String assignedRouteName) {
        this.assignedRouteName = assignedRouteName;
    }
}
