package com.smartorder.controller;

import com.smartorder.dto.OrderRequest;
import com.smartorder.dto.OrderStatusUpdate;
import com.smartorder.model.Order;
import com.smartorder.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    
    @Autowired
    private OrderService orderService;
    
    @GetMapping
    @PreAuthorize("hasAnyAuthority('WAITER', 'KITCHEN', 'ADMIN')")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
    
    @GetMapping("/active")
    @PreAuthorize("hasAnyAuthority('WAITER', 'KITCHEN', 'ADMIN')")
    public ResponseEntity<List<Order>> getActiveOrders() {
        return ResponseEntity.ok(orderService.getActiveOrders());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }
    
    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody OrderRequest request) {
        return ResponseEntity.ok(orderService.createOrder(request));
    }
    
    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyAuthority('KITCHEN', 'WAITER', 'ADMIN')")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long id, @RequestBody OrderStatusUpdate statusUpdate) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, statusUpdate.getStatus()));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/statistics/popular")
    @PreAuthorize("hasAnyAuthority('WAITER', 'ADMIN')")
    public ResponseEntity<List<Map<String, Object>>> getPopularItems(@RequestParam(defaultValue = "7") int days) {
        List<Object[]> results = orderService.getPopularItems(days);
        List<Map<String, Object>> response = results.stream()
            .map(row -> {
                Map<String, Object> item = new HashMap<>();
                item.put("name", row[0]);
                item.put("count", row[1]);
                return item;
            })
            .toList();
        return ResponseEntity.ok(response);
    }
}
