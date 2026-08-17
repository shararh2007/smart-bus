package com.smartbus.service.impl;

import com.smartbus.dto.ScheduleDTO;
import com.smartbus.entity.Bus;
import com.smartbus.entity.BusSchedule;
import com.smartbus.entity.BusStop;
import com.smartbus.entity.Route;
import com.smartbus.exception.ResourceNotFoundException;
import com.smartbus.repository.BusRepository;
import com.smartbus.repository.BusScheduleRepository;
import com.smartbus.repository.BusStopRepository;
import com.smartbus.repository.RouteRepository;
import com.smartbus.service.ScheduleService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ScheduleServiceImpl implements ScheduleService {

    private final BusScheduleRepository scheduleRepository;
    private final BusRepository busRepository;
    private final RouteRepository routeRepository;
    private final BusStopRepository busStopRepository;

    public ScheduleServiceImpl(BusScheduleRepository scheduleRepository,
                               BusRepository busRepository,
                               RouteRepository routeRepository,
                               BusStopRepository busStopRepository) {
        this.scheduleRepository = scheduleRepository;
        this.busRepository = busRepository;
        this.routeRepository = routeRepository;
        this.busStopRepository = busStopRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ScheduleDTO> getAllSchedules(Long busId, Long routeId, Long stopId) {
        List<BusSchedule> schedules;
        if (stopId != null) {
            schedules = scheduleRepository.findByStopIdOrderByScheduledArrivalTimeAsc(stopId);
        } else if (routeId != null) {
            schedules = scheduleRepository.findByRouteId(routeId);
        } else if (busId != null) {
            schedules = scheduleRepository.findByBusId(busId);
        } else {
            schedules = scheduleRepository.findAll();
        }

        return schedules.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ScheduleDTO getScheduleById(Long id) {
        BusSchedule schedule = scheduleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("BusSchedule", "id", id));
        return convertToDTO(schedule);
    }

    @Override
    public ScheduleDTO createSchedule(ScheduleDTO dto) {
        Bus bus = busRepository.findById(dto.getBusId())
                .orElseThrow(() -> new ResourceNotFoundException("Bus", "id", dto.getBusId()));
        Route route = routeRepository.findById(dto.getRouteId())
                .orElseThrow(() -> new ResourceNotFoundException("Route", "id", dto.getRouteId()));
        BusStop stop = busStopRepository.findById(dto.getStopId())
                .orElseThrow(() -> new ResourceNotFoundException("BusStop", "id", dto.getStopId()));

        BusSchedule schedule = new BusSchedule();
        schedule.setBus(bus);
        schedule.setRoute(route);
        schedule.setStop(stop);
        schedule.setScheduledArrivalTime(dto.getScheduledArrivalTime());

        BusSchedule saved = scheduleRepository.save(schedule);
        return convertToDTO(saved);
    }

    @Override
    public ScheduleDTO updateSchedule(Long id, ScheduleDTO dto) {
        BusSchedule schedule = scheduleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("BusSchedule", "id", id));

        Bus bus = busRepository.findById(dto.getBusId())
                .orElseThrow(() -> new ResourceNotFoundException("Bus", "id", dto.getBusId()));
        Route route = routeRepository.findById(dto.getRouteId())
                .orElseThrow(() -> new ResourceNotFoundException("Route", "id", dto.getRouteId()));
        BusStop stop = busStopRepository.findById(dto.getStopId())
                .orElseThrow(() -> new ResourceNotFoundException("BusStop", "id", dto.getStopId()));

        schedule.setBus(bus);
        schedule.setRoute(route);
        schedule.setStop(stop);
        schedule.setScheduledArrivalTime(dto.getScheduledArrivalTime());

        BusSchedule updated = scheduleRepository.save(schedule);
        return convertToDTO(updated);
    }

    @Override
    public void deleteSchedule(Long id) {
        if (!scheduleRepository.existsById(id)) {
            throw new ResourceNotFoundException("BusSchedule", "id", id);
        }
        scheduleRepository.deleteById(id);
    }

    private ScheduleDTO convertToDTO(BusSchedule schedule) {
        return new ScheduleDTO(
                schedule.getId(),
                schedule.getBus().getId(),
                schedule.getBus().getBusNumber(),
                schedule.getRoute().getId(),
                schedule.getRoute().getRouteNumber(),
                schedule.getRoute().getRouteName(),
                schedule.getStop().getId(),
                schedule.getStop().getStopName(),
                schedule.getScheduledArrivalTime()
        );
    }
}
