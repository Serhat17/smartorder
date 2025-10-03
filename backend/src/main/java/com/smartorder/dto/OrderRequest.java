package com.smartorder.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequest {
    private Long tableId;
    private String customerNotes;
    private List<OrderItemRequest> items;
    
    @Data
    public static class OrderItemRequest {
        private Long menuItemId;
        private Integer quantity;
        private String specialInstructions;
    }
}
