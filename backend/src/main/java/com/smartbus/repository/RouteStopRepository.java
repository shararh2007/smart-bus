package com.smartbus.repository;

import com.smartbus.entity.RouteStop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RouteStopRepository extends JpaRepository<RouteStop, Long> {
    List<RouteStop> findByRouteIdOrderByStopOrderAsc(Long routeId);
    List<RouteStop> findByRouteId(Long routeId);
    List<RouteStop> findByStopId(Long stopId);
    Optional<RouteStop> findByRouteIdAndStopId(Long routeId, Long stopId);
    void deleteByRouteId(Long routeId);
}
