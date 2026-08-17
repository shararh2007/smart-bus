package com.smartbus.service;

import com.smartbus.dto.BusDTO;
import com.smartbus.dto.LocationDTO;
import com.smartbus.dto.TrackingDTO;

import java.util.List;

public interface BusService {
    List<BusDTO> getAllBuses(String status);
    BusDTO getBusById(Long id);
    BusDTO createBus(BusDTO busDTO);
    BusDTO updateBus(Long id, BusDTO busDTO);
    void deleteBus(Long id);
    LocationDTO getBusLocation(Long id);
    List<TrackingDTO> getBusTrackingHistory(Long id);
}
