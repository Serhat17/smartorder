package com.smartorder.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name = "menu_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MenuItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(length = 1000)
    private String description;
    
    @Column(nullable = false)
    private BigDecimal price;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Category category;
    
    private String imageUrl;
    
    @Column(nullable = false)
    private Boolean available = true;
    
    @Column(name = "estimated_prep_time")
    private Integer estimatedPrepTimeMinutes = 15; // Default 15 minutes
    
    public enum Category {
        PIZZA,
        PASTA,
        SALAD,
        DESSERT,
        DRINK,
        APPETIZER
    }
}
