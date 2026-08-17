package com.smartbus.repository;

import com.smartbus.entity.BusRoute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BusRouteRepository extends JpaRepository<BusRoute, Long> {
    List<BusRoute> findByBusId(Long busId);
    List<BusRoute> findByRouteId(Long routeId);
    Optional<BusRoute> findByBusIdAndRouteId(Long busId, Long routeId);
    boolean existsByBusIdAndRouteId(Long busId, Long routeId);
    void deleteByBusIdAndRouteId(Long busId, Long routeId);
}
