package com.smartorder.service;

import com.smartorder.model.Order;
import com.smartorder.model.OrderItem;
import com.smartorder.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    @Autowired
    private OrderRepository orderRepository;

    public Map<String, Object> getDashboardStatistics(LocalDate startDate, LocalDate endDate) {
        LocalDateTime start = startDate.atStartOfDay();
        LocalDateTime end = endDate.atTime(23, 59, 59);
        
        List<Order> orders = orderRepository.findByCreatedAtBetween(start, end);
        
        Map<String, Object> stats = new HashMap<>();
        
        // Total orders
        stats.put("totalOrders", orders.size());
        
        // Total revenue
        BigDecimal totalRevenue = orders.stream()
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        stats.put("totalRevenue", totalRevenue);
        
        // Average order value
        BigDecimal avgOrderValue = orders.isEmpty() ? BigDecimal.ZERO : 
                totalRevenue.divide(BigDecimal.valueOf(orders.size()), 2, RoundingMode.HALF_UP);
        stats.put("averageOrderValue", avgOrderValue);
        
        // Orders by status
        Map<Order.OrderStatus, Long> ordersByStatus = orders.stream()
                .collect(Collectors.groupingBy(Order::getStatus, Collectors.counting()));
        stats.put("ordersByStatus", ordersByStatus);
        
        // Completed orders
        long completedOrders = orders.stream()
                .filter(o -> o.getStatus() == Order.OrderStatus.COMPLETED)
                .count();
        stats.put("completedOrders", completedOrders);
        
        return stats;
    }

    public Map<String, Object> getRevenueStatistics(LocalDate startDate, LocalDate endDate) {
        LocalDateTime start = startDate.atStartOfDay();
        LocalDateTime end = endDate.atTime(23, 59, 59);
        
        List<Order> orders = orderRepository.findByCreatedAtBetween(start, end);
        
        Map<String, Object> revenueStats = new HashMap<>();
        
        // Daily revenue
        Map<String, BigDecimal> dailyRevenue = orders.stream()
                .collect(Collectors.groupingBy(
                        order -> order.getCreatedAt().toLocalDate().toString(),
                        Collectors.mapping(Order::getTotalAmount, 
                                Collectors.reducing(BigDecimal.ZERO, BigDecimal::add))
                ));
        
        revenueStats.put("dailyRevenue", dailyRevenue);
        
        // Total revenue
        BigDecimal totalRevenue = orders.stream()
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        revenueStats.put("totalRevenue", totalRevenue);
        
        return revenueStats;
    }

    public Map<String, Object> getPopularItems(int limit) {
        List<Order> allOrders = orderRepository.findAll();
        
        Map<String, Object> itemStats = new HashMap<>();
        Map<String, Long> itemCount = new HashMap<>();
        Map<String, BigDecimal> itemRevenue = new HashMap<>();
        
        for (Order order : allOrders) {
            for (OrderItem item : order.getItems()) {
                String itemName = item.getMenuItem().getName();
                itemCount.merge(itemName, (long) item.getQuantity(), Long::sum);
                BigDecimal revenue = item.getPriceAtOrder().multiply(BigDecimal.valueOf(item.getQuantity()));
                itemRevenue.merge(itemName, revenue, BigDecimal::add);
            }
        }
        
        // Sort by count and get top items
        List<Map<String, Object>> topItems = itemCount.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(limit)
                .map(entry -> {
                    Map<String, Object> item = new HashMap<>();
                    item.put("name", entry.getKey());
                    item.put("count", entry.getValue());
                    item.put("revenue", itemRevenue.get(entry.getKey()));
                    return item;
                })
                .collect(Collectors.toList());
        
        itemStats.put("topItems", topItems);
        
        return itemStats;
    }

    public Map<String, Object> getOrderTrends(LocalDate startDate, LocalDate endDate) {
        LocalDateTime start = startDate.atStartOfDay();
        LocalDateTime end = endDate.atTime(23, 59, 59);
        
        List<Order> orders = orderRepository.findByCreatedAtBetween(start, end);
        
        Map<String, Object> trends = new HashMap<>();
        
        // Orders per day
        Map<String, Long> ordersPerDay = orders.stream()
                .collect(Collectors.groupingBy(
                        order -> order.getCreatedAt().toLocalDate().toString(),
                        Collectors.counting()
                ));
        
        trends.put("ordersPerDay", ordersPerDay);
        
        return trends;
    }

    public Map<String, Object> getPeakHours() {
        List<Order> allOrders = orderRepository.findAll();
        
        Map<Integer, Long> ordersByHour = allOrders.stream()
                .collect(Collectors.groupingBy(
                        order -> order.getCreatedAt().getHour(),
                        Collectors.counting()
                ));
        
        Map<String, Object> peakHours = new HashMap<>();
        peakHours.put("ordersByHour", ordersByHour);
        
        // Find peak hour
        Optional<Map.Entry<Integer, Long>> peak = ordersByHour.entrySet().stream()
                .max(Map.Entry.comparingByValue());
        
        peak.ifPresent(entry -> peakHours.put("peakHour", entry.getKey()));
        
        return peakHours;
    }
}
