package com.smartorder.repository;

import com.smartorder.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByStatus(Order.OrderStatus status);
    List<Order> findByTableId(Long tableId);
    
    @Query("SELECT o FROM Order o WHERE o.status IN ('PENDING', 'CONFIRMED', 'IN_PROGRESS', 'READY_IN_10_MIN', 'READY') ORDER BY o.createdAt DESC")
    List<Order> findActiveOrders();
    
    @Query("SELECT o FROM Order o WHERE o.createdAt >= :startDate ORDER BY o.createdAt DESC")
    List<Order> findOrdersSince(LocalDateTime startDate);
    
    @Query("SELECT oi.menuItem.name, SUM(oi.quantity) as total FROM OrderItem oi " +
           "WHERE oi.order.createdAt >= :startDate " +
           "GROUP BY oi.menuItem.name " +
           "ORDER BY total DESC")
    List<Object[]> findPopularItems(LocalDateTime startDate);
    
    List<Order> findByCreatedAtBetween(LocalDateTime start, LocalDateTime end);
}
