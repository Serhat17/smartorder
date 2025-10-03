package com.smartorder.repository;

import com.smartorder.model.RestaurantTable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RestaurantTableRepository extends JpaRepository<RestaurantTable, Long> {
    Optional<RestaurantTable> findByTableNumber(String tableNumber);
    Optional<RestaurantTable> findByQrCode(String qrCode);
    boolean existsByTableNumber(String tableNumber);
}
