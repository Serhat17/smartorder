package com.smartorder.service;

import com.smartorder.model.MenuItem;
import com.smartorder.repository.MenuItemRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MenuServiceTest {
    
    @Mock
    private MenuItemRepository menuItemRepository;
    
    @InjectMocks
    private MenuService menuService;
    
    private MenuItem testMenuItem;
    
    @BeforeEach
    void setUp() {
        testMenuItem = new MenuItem();
        testMenuItem.setId(1L);
        testMenuItem.setName("Test Pizza");
        testMenuItem.setDescription("Test Description");
        testMenuItem.setPrice(new BigDecimal("12.99"));
        testMenuItem.setCategory(MenuItem.Category.PIZZA);
        testMenuItem.setAvailable(true);
    }
    
    @Test
    void testGetAllMenuItems() {
        List<MenuItem> menuItems = Arrays.asList(testMenuItem);
        when(menuItemRepository.findAll()).thenReturn(menuItems);
        
        List<MenuItem> result = menuService.getAllMenuItems();
        
        assertEquals(1, result.size());
        assertEquals("Test Pizza", result.get(0).getName());
        verify(menuItemRepository, times(1)).findAll();
    }
    
    @Test
    void testGetAvailableMenuItems() {
        List<MenuItem> menuItems = Arrays.asList(testMenuItem);
        when(menuItemRepository.findAllAvailableOrdered()).thenReturn(menuItems);
        
        List<MenuItem> result = menuService.getAvailableMenuItems();
        
        assertEquals(1, result.size());
        assertTrue(result.get(0).getAvailable());
        verify(menuItemRepository, times(1)).findAllAvailableOrdered();
    }
    
    @Test
    void testGetMenuItemById() {
        when(menuItemRepository.findById(1L)).thenReturn(Optional.of(testMenuItem));
        
        MenuItem result = menuService.getMenuItemById(1L);
        
        assertNotNull(result);
        assertEquals("Test Pizza", result.getName());
        verify(menuItemRepository, times(1)).findById(1L);
    }
    
    @Test
    void testGetMenuItemByIdNotFound() {
        when(menuItemRepository.findById(999L)).thenReturn(Optional.empty());
        
        assertThrows(RuntimeException.class, () -> menuService.getMenuItemById(999L));
    }
    
    @Test
    void testCreateMenuItem() {
        when(menuItemRepository.save(any(MenuItem.class))).thenReturn(testMenuItem);
        
        MenuItem result = menuService.createMenuItem(testMenuItem);
        
        assertNotNull(result);
        assertEquals("Test Pizza", result.getName());
        verify(menuItemRepository, times(1)).save(testMenuItem);
    }
    
    @Test
    void testUpdateMenuItem() {
        MenuItem updatedItem = new MenuItem();
        updatedItem.setName("Updated Pizza");
        updatedItem.setDescription("Updated Description");
        updatedItem.setPrice(new BigDecimal("15.99"));
        updatedItem.setCategory(MenuItem.Category.PIZZA);
        updatedItem.setAvailable(true);
        
        when(menuItemRepository.findById(1L)).thenReturn(Optional.of(testMenuItem));
        when(menuItemRepository.save(any(MenuItem.class))).thenReturn(testMenuItem);
        
        MenuItem result = menuService.updateMenuItem(1L, updatedItem);
        
        assertNotNull(result);
        verify(menuItemRepository, times(1)).save(any(MenuItem.class));
    }
    
    @Test
    void testDeleteMenuItem() {
        doNothing().when(menuItemRepository).deleteById(1L);
        
        menuService.deleteMenuItem(1L);
        
        verify(menuItemRepository, times(1)).deleteById(1L);
    }
}
