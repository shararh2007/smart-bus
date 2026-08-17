package com.smartbus.repository;

import com.smartbus.entity.BusTracking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BusTrackingRepository extends JpaRepository<BusTracking, Long> {
    List<BusTracking> findByBusIdOrderByRecordedAtDesc(Long busId);
    Optional<BusTracking> findFirstByBusIdOrderByRecordedAtDesc(Long busId);
    List<BusTracking> findTop20ByBusIdOrderByRecordedAtDesc(Long busId);
}
