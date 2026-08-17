package com.smartbus.service;

import com.smartbus.dto.ArrivalDTO;

import java.util.List;

public interface ArrivalService {
    List<ArrivalDTO> getArrivalsForStop(Long stopId);
}
