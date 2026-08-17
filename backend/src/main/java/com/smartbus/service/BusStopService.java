package com.smartbus.service;

import com.smartbus.dto.BusStopDTO;

import java.util.List;

public interface BusStopService {
    List<BusStopDTO> getAllStops(String search);
    BusStopDTO getStopById(Long id);
    BusStopDTO createStop(BusStopDTO stopDTO);
    BusStopDTO updateStop(Long id, BusStopDTO stopDTO);
    void deleteStop(Long id);
}
