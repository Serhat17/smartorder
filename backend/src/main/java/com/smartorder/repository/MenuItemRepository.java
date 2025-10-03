package com.smartorder.repository;

import com.smartorder.model.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByAvailableTrue();
    List<MenuItem> findByCategory(MenuItem.Category category);
    
    @Query("SELECT m FROM MenuItem m WHERE m.available = true ORDER BY m.category, m.name")
    List<MenuItem> findAllAvailableOrdered();
}
