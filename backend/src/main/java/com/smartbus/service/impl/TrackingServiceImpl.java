package com.smartbus.service.impl;

import com.smartbus.dto.LocationDTO;
import com.smartbus.dto.TrackingDTO;
import com.smartbus.entity.Bus;
import com.smartbus.entity.BusTracking;
import com.smartbus.exception.ResourceNotFoundException;
import com.smartbus.repository.BusRepository;
import com.smartbus.repository.BusTrackingRepository;
import com.smartbus.service.TrackingService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class TrackingServiceImpl implements TrackingService {

    private final BusTrackingRepository trackingRepository;
    private final BusRepository busRepository;

    public TrackingServiceImpl(BusTrackingRepository trackingRepository,
                               BusRepository busRepository) {
        this.trackingRepository = trackingRepository;
        this.busRepository = busRepository;
    }

    @Override
    public TrackingDTO recordTracking(TrackingDTO dto) {
        Bus bus = busRepository.findById(dto.getBusId())
                .orElseThrow(() -> new ResourceNotFoundException("Bus", "id", dto.getBusId()));

        BusTracking tracking = new BusTracking();
        tracking.setBus(bus);
        tracking.setLatitude(dto.getLatitude());
        tracking.setLongitude(dto.getLongitude());
        tracking.setSpeed(dto.getSpeed());
        tracking.setRecordedAt(OffsetDateTime.now());

        BusTracking saved = trackingRepository.save(tracking);

        // Update bus's latest location
        bus.setCurrentLatitude(dto.getLatitude());
        bus.setCurrentLongitude(dto.getLongitude());
        bus.setUpdatedAt(OffsetDateTime.now());
        busRepository.save(bus);

        return new TrackingDTO(
                saved.getId(),
                bus.getId(),
                bus.getBusNumber(),
                saved.getLatitude(),
                saved.getLongitude(),
                saved.getSpeed(),
                saved.getRecordedAt()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public LocationDTO getLatestLocation(Long busId) {
        Bus bus = busRepository.findById(busId)
                .orElseThrow(() -> new ResourceNotFoundException("Bus", "id", busId));

        Optional<BusTracking> latest = trackingRepository.findFirstByBusIdOrderByRecordedAtDesc(busId);
        Double speed = latest.map(BusTracking::getSpeed).orElse(0.0);
        OffsetDateTime recordedAt = latest.map(BusTracking::getRecordedAt).orElse(bus.getUpdatedAt());

        Double lat = bus.getCurrentLatitude();
        Double lon = bus.getCurrentLongitude();
        if (lat == null && latest.isPresent()) {
            lat = latest.get().getLatitude();
            lon = latest.get().getLongitude();
        }

        return new LocationDTO(
                bus.getId(),
                bus.getBusNumber(),
                bus.getRegistrationNumber(),
                bus.getStatus(),
                lat,
                lon,
                speed,
                recordedAt
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<TrackingDTO> getTrackingHistory(Long busId) {
        if (!busRepository.existsById(busId)) {
            throw new ResourceNotFoundException("Bus", "id", busId);
        }

        List<BusTracking> history = trackingRepository.findTop20ByBusIdOrderByRecordedAtDesc(busId);
        return history.stream().map(t -> new TrackingDTO(
                t.getId(),
                t.getBus().getId(),
                t.getBus().getBusNumber(),
                t.getLatitude(),
                t.getLongitude(),
                t.getSpeed(),
                t.getRecordedAt()
        )).collect(Collectors.toList());
    }
}
