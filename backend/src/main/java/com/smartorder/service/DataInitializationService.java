package com.smartorder.service;

import com.smartorder.model.MenuItem;
import com.smartorder.model.RestaurantTable;
import com.smartorder.model.User;
import com.smartorder.repository.MenuItemRepository;
import com.smartorder.repository.RestaurantTableRepository;
import com.smartorder.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.UUID;

@Service
public class DataInitializationService implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private RestaurantTableRepository tableRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        initializeUsers();
        initializeMenuItems();
        initializeTables();
    }
    
    private void initializeUsers() {
        if (userRepository.count() == 0) {
            // Admin user
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(User.UserRole.ADMIN);
            admin.setActive(true);
            userRepository.save(admin);
            
            // Waiter user
            User waiter = new User();
            waiter.setUsername("waiter");
            waiter.setPassword(passwordEncoder.encode("waiter123"));
            waiter.setRole(User.UserRole.WAITER);
            waiter.setActive(true);
            userRepository.save(waiter);
            
            // Kitchen user
            User kitchen = new User();
            kitchen.setUsername("kitchen");
            kitchen.setPassword(passwordEncoder.encode("kitchen123"));
            kitchen.setRole(User.UserRole.KITCHEN);
            kitchen.setActive(true);
            userRepository.save(kitchen);
            
            System.out.println("✓ Users initialized");
        }
    }
    
    private void initializeMenuItems() {
        if (menuItemRepository.count() == 0) {
            // Pizzas
            createMenuItem("Margherita", "Classic tomato sauce, mozzarella, fresh basil", 
                new BigDecimal("12.99"), MenuItem.Category.PIZZA);
            createMenuItem("Pepperoni", "Tomato sauce, mozzarella, pepperoni slices", 
                new BigDecimal("14.99"), MenuItem.Category.PIZZA);
            createMenuItem("Quattro Formaggi", "Four cheese blend: mozzarella, gorgonzola, parmesan, fontina", 
                new BigDecimal("15.99"), MenuItem.Category.PIZZA);
            createMenuItem("Vegetariana", "Tomato sauce, mozzarella, bell peppers, mushrooms, olives, onions", 
                new BigDecimal("13.99"), MenuItem.Category.PIZZA);
            
            // Pasta
            createMenuItem("Spaghetti Carbonara", "Eggs, pecorino cheese, guanciale, black pepper", 
                new BigDecimal("13.99"), MenuItem.Category.PASTA);
            createMenuItem("Penne Arrabbiata", "Spicy tomato sauce, garlic, chili peppers", 
                new BigDecimal("11.99"), MenuItem.Category.PASTA);
            createMenuItem("Fettuccine Alfredo", "Creamy parmesan sauce, butter", 
                new BigDecimal("12.99"), MenuItem.Category.PASTA);
            createMenuItem("Lasagna Bolognese", "Layered pasta, meat sauce, béchamel, parmesan", 
                new BigDecimal("14.99"), MenuItem.Category.PASTA);
            
            // Salads
            createMenuItem("Caesar Salad", "Romaine lettuce, croutons, parmesan, Caesar dressing", 
                new BigDecimal("8.99"), MenuItem.Category.SALAD);
            createMenuItem("Caprese Salad", "Fresh mozzarella, tomatoes, basil, olive oil", 
                new BigDecimal("9.99"), MenuItem.Category.SALAD);
            
            // Desserts
            createMenuItem("Tiramisu", "Coffee-soaked ladyfingers, mascarpone cream, cocoa", 
                new BigDecimal("6.99"), MenuItem.Category.DESSERT);
            createMenuItem("Panna Cotta", "Italian cream dessert with berry sauce", 
                new BigDecimal("5.99"), MenuItem.Category.DESSERT);
            
            // Drinks
            createMenuItem("Coca Cola", "330ml", new BigDecimal("2.99"), MenuItem.Category.DRINK);
            createMenuItem("Sprite", "330ml", new BigDecimal("2.99"), MenuItem.Category.DRINK);
            createMenuItem("Water", "500ml", new BigDecimal("1.99"), MenuItem.Category.DRINK);
            createMenuItem("Orange Juice", "Fresh squeezed, 250ml", new BigDecimal("3.99"), MenuItem.Category.DRINK);
            createMenuItem("Espresso", "Italian coffee", new BigDecimal("2.49"), MenuItem.Category.DRINK);
            createMenuItem("Cappuccino", "Espresso with steamed milk foam", new BigDecimal("3.49"), MenuItem.Category.DRINK);
            
            System.out.println("✓ Menu items initialized");
        }
    }
    
    private void createMenuItem(String name, String description, BigDecimal price, MenuItem.Category category) {
        MenuItem item = new MenuItem();
        item.setName(name);
        item.setDescription(description);
        item.setPrice(price);
        item.setCategory(category);
        item.setAvailable(true);
        menuItemRepository.save(item);
    }
    
    private void initializeTables() {
        if (tableRepository.count() == 0) {
            for (int i = 1; i <= 10; i++) {
                RestaurantTable table = new RestaurantTable();
                table.setTableNumber("T" + String.format("%02d", i));
                table.setCapacity(i % 3 == 0 ? 6 : 4);
                table.setStatus(RestaurantTable.TableStatus.AVAILABLE);
                table.setQrCode(UUID.randomUUID().toString());
                tableRepository.save(table);
            }
            System.out.println("✓ Tables initialized");
        }
    }
}
