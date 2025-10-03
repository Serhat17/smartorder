package com.smartorder.repository;

import com.smartorder.model.SpecialOffer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SpecialOfferRepository extends JpaRepository<SpecialOffer, Long> {
    List<SpecialOffer> findByActiveTrue();
    
    @Query("SELECT s FROM SpecialOffer s WHERE s.active = true AND s.startDate <= :now AND s.endDate >= :now")
    List<SpecialOffer> findCurrentActiveOffers(LocalDateTime now);
}
