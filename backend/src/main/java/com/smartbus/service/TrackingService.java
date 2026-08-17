package com.smartbus.service;

import com.smartbus.dto.LocationDTO;
import com.smartbus.dto.TrackingDTO;

import java.util.List;

public interface TrackingService {
    TrackingDTO recordTracking(TrackingDTO trackingDTO);
    LocationDTO getLatestLocation(Long busId);
    List<TrackingDTO> getTrackingHistory(Long busId);
}
