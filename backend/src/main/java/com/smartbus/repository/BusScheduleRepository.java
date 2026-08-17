package com.smartbus.repository;

import com.smartbus.entity.BusSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BusScheduleRepository extends JpaRepository<BusSchedule, Long> {
    List<BusSchedule> findByStopId(Long stopId);
    List<BusSchedule> findByRouteId(Long routeId);
    List<BusSchedule> findByBusId(Long busId);
    List<BusSchedule> findByRouteIdAndStopId(Long routeId, Long stopId);
    List<BusSchedule> findByStopIdOrderByScheduledArrivalTimeAsc(Long stopId);
}
