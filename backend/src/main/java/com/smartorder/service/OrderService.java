package com.smartorder.service;

import com.smartorder.dto.OrderRequest;
import com.smartorder.model.*;
import com.smartorder.repository.MenuItemRepository;
import com.smartorder.repository.OrderRepository;
import com.smartorder.repository.RestaurantTableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@Transactional
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private RestaurantTableRepository tableRepository;
    
    @Autowired
    private RestTemplate restTemplate;
    
    private static final String NOTIFICATION_SERVICE_URL = "http://localhost:3000/notify";
    
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    public List<Order> getActiveOrders() {
        return orderRepository.findActiveOrders();
    }
    
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found: " + id));
    }
    
    public Order createOrder(OrderRequest request) {
        RestaurantTable table = tableRepository.findById(request.getTableId())
                .orElseThrow(() -> new RuntimeException("Table not found: " + request.getTableId()));
        
        Order order = new Order();
        order.setTable(table);
        order.setCustomerNotes(request.getCustomerNotes());
        order.setStatus(Order.OrderStatus.PENDING);
        
        for (OrderRequest.OrderItemRequest itemRequest : request.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemRequest.getMenuItemId())
                    .orElseThrow(() -> new RuntimeException("Menu item not found: " + itemRequest.getMenuItemId()));
            
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setMenuItem(menuItem);
            orderItem.setQuantity(itemRequest.getQuantity());
            orderItem.setPriceAtOrder(menuItem.getPrice());
            orderItem.setSpecialInstructions(itemRequest.getSpecialInstructions());
            
            order.getItems().add(orderItem);
        }
        
        order.calculateTotal();
        Order savedOrder = orderRepository.save(order);
        
        // Notify kitchen
        sendNotification(savedOrder.getId(), "New order received", "KITCHEN");
        
        return savedOrder;
    }
    
    public Order updateOrderStatus(Long id, Order.OrderStatus status) {
        Order order = getOrderById(id);
        Order.OrderStatus oldStatus = order.getStatus();
        order.setStatus(status);
        order.setUpdatedAt(LocalDateTime.now());
        Order updatedOrder = orderRepository.save(order);
        
        // Send notifications based on status change
        String message = getStatusMessage(status, order.getId());
        if (status == Order.OrderStatus.IN_PROGRESS || 
            status == Order.OrderStatus.READY_IN_10_MIN || 
            status == Order.OrderStatus.READY) {
            sendNotification(order.getId(), message, "CUSTOMER");
            sendNotification(order.getId(), message, "WAITER");
        }
        
        return updatedOrder;
    }
    
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
    
    public List<Object[]> getPopularItems(int days) {
        LocalDateTime startDate = LocalDateTime.now().minusDays(days);
        return orderRepository.findPopularItems(startDate);
    }
    
    private void sendNotification(Long orderId, String message, String target) {
        try {
            Map<String, Object> notification = new HashMap<>();
            notification.put("orderId", orderId);
            notification.put("message", message);
            notification.put("target", target);
            notification.put("timestamp", LocalDateTime.now().toString());
            
            restTemplate.postForEntity(NOTIFICATION_SERVICE_URL, notification, String.class);
        } catch (Exception e) {
            // Log error but don't fail the order operation
            System.err.println("Failed to send notification: " + e.getMessage());
        }
    }
    
    private String getStatusMessage(Order.OrderStatus status, Long orderId) {
        return switch (status) {
            case IN_PROGRESS -> "Order #" + orderId + " is now being prepared";
            case READY_IN_10_MIN -> "Order #" + orderId + " will be ready in 10 minutes";
            case READY -> "Order #" + orderId + " is ready for pickup";
            case COMPLETED -> "Order #" + orderId + " has been completed";
            default -> "Order #" + orderId + " status updated to " + status;
        };
    }
}
