package com.smartbus.service.impl;

import com.smartbus.dto.ArrivalDTO;
import com.smartbus.entity.Bus;
import com.smartbus.entity.BusSchedule;
import com.smartbus.entity.BusStop;
import com.smartbus.entity.BusTracking;
import com.smartbus.entity.Route;
import com.smartbus.exception.ResourceNotFoundException;
import com.smartbus.repository.BusScheduleRepository;
import com.smartbus.repository.BusStopRepository;
import com.smartbus.repository.BusTrackingRepository;
import com.smartbus.service.ArrivalService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional(readOnly = true)
public class ArrivalServiceImpl implements ArrivalService {

    private final BusStopRepository busStopRepository;
    private final BusScheduleRepository busScheduleRepository;
    private final BusTrackingRepository busTrackingRepository;

    public ArrivalServiceImpl(BusStopRepository busStopRepository,
                              BusScheduleRepository busScheduleRepository,
                              BusTrackingRepository busTrackingRepository) {
        this.busStopRepository = busStopRepository;
        this.busScheduleRepository = busScheduleRepository;
        this.busTrackingRepository = busTrackingRepository;
    }

    @Override
    public List<ArrivalDTO> getArrivalsForStop(Long stopId) {
        BusStop stop = busStopRepository.findById(stopId)
                .orElseThrow(() -> new ResourceNotFoundException("BusStop", "id", stopId));

        List<BusSchedule> schedules = busScheduleRepository.findByStopIdOrderByScheduledArrivalTimeAsc(stopId);
        List<ArrivalDTO> arrivals = new ArrayList<>();

        for (BusSchedule schedule : schedules) {
            Bus bus = schedule.getBus();
            Route route = schedule.getRoute();

            ArrivalDTO arrival = new ArrivalDTO();
            arrival.setStopId(stop.getId());
            arrival.setStopName(stop.getStopName());
            arrival.setStopAddress(stop.getAddress());

            arrival.setBusId(bus.getId());
            arrival.setBusNumber(bus.getBusNumber());
            arrival.setRegistrationNumber(bus.getRegistrationNumber());
            arrival.setBusStatus(bus.getStatus());

            arrival.setRouteId(route.getId());
            arrival.setRouteNumber(route.getRouteNumber());
            arrival.setRouteName(route.getRouteName());
            arrival.setDestination(route.getEndLocation());

            arrival.setScheduledArrivalTime(schedule.getScheduledArrivalTime());

            // Latest tracking info
            Optional<BusTracking> latestTracking = busTrackingRepository.findFirstByBusIdOrderByRecordedAtDesc(bus.getId());
            if (latestTracking.isPresent()) {
                BusTracking track = latestTracking.get();
                arrival.setCurrentLatitude(track.getLatitude());
                arrival.setCurrentLongitude(track.getLongitude());
                arrival.setCurrentSpeed(track.getSpeed());
            } else {
                arrival.setCurrentLatitude(bus.getCurrentLatitude());
                arrival.setCurrentLongitude(bus.getCurrentLongitude());
                arrival.setCurrentSpeed(0.0);
            }

            if ("MAINTENANCE".equalsIgnoreCase(bus.getStatus()) || "INACTIVE".equalsIgnoreCase(bus.getStatus())) {
                arrival.setStatusMessage("Service Alert: " + bus.getStatus());
            } else {
                arrival.setStatusMessage("On Schedule");
            }

            arrivals.add(arrival);
        }

        return arrivals;
    }
}
