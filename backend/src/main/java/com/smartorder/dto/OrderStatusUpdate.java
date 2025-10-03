package com.smartorder.dto;

import com.smartorder.model.Order;
import lombok.Data;

@Data
public class OrderStatusUpdate {
    private Order.OrderStatus status;
}
