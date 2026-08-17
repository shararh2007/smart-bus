package com.smartbus.service.impl;

import com.smartbus.dto.BusStopDTO;
import com.smartbus.entity.BusStop;
import com.smartbus.exception.ResourceNotFoundException;
import com.smartbus.repository.BusStopRepository;
import com.smartbus.repository.RouteStopRepository;
import com.smartbus.service.BusStopService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class BusStopServiceImpl implements BusStopService {

    private final BusStopRepository busStopRepository;
    private final RouteStopRepository routeStopRepository;

    public BusStopServiceImpl(BusStopRepository busStopRepository,
                              RouteStopRepository routeStopRepository) {
        this.busStopRepository = busStopRepository;
        this.routeStopRepository = routeStopRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusStopDTO> getAllStops(String search) {
        List<BusStop> stops;
        if (search != null && !search.trim().isEmpty()) {
            stops = busStopRepository.findByStopNameContainingIgnoreCase(search.trim());
        } else {
            stops = busStopRepository.findAll();
        }

        return stops.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public BusStopDTO getStopById(Long id) {
        BusStop stop = busStopRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("BusStop", "id", id));
        return convertToDTO(stop);
    }

    @Override
    public BusStopDTO createStop(BusStopDTO stopDTO) {
        BusStop stop = new BusStop();
        stop.setStopName(stopDTO.getStopName());
        stop.setLatitude(stopDTO.getLatitude());
        stop.setLongitude(stopDTO.getLongitude());
        stop.setAddress(stopDTO.getAddress());

        BusStop saved = busStopRepository.save(stop);
        return convertToDTO(saved);
    }

    @Override
    public BusStopDTO updateStop(Long id, BusStopDTO stopDTO) {
        BusStop stop = busStopRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("BusStop", "id", id));

        stop.setStopName(stopDTO.getStopName());
        stop.setLatitude(stopDTO.getLatitude());
        stop.setLongitude(stopDTO.getLongitude());
        stop.setAddress(stopDTO.getAddress());

        BusStop updated = busStopRepository.save(stop);
        return convertToDTO(updated);
    }

    @Override
    public void deleteStop(Long id) {
        if (!busStopRepository.existsById(id)) {
            throw new ResourceNotFoundException("BusStop", "id", id);
        }
        busStopRepository.deleteById(id);
    }

    private BusStopDTO convertToDTO(BusStop stop) {
        BusStopDTO dto = new BusStopDTO(
                stop.getId(),
                stop.getStopName(),
                stop.getLatitude(),
                stop.getLongitude(),
                stop.getAddress(),
                stop.getCreatedAt()
        );

        int routesCount = routeStopRepository.findByStopId(stop.getId()).size();
        dto.setRoutesPassingCount(routesCount);

        return dto;
    }
}
