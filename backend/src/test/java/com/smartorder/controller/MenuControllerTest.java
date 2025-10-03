package com.smartorder.controller;

import com.smartorder.model.MenuItem;
import com.smartorder.service.MenuService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(MenuController.class)
@AutoConfigureMockMvc(addFilters = false)
class MenuControllerTest {
    
    @Autowired
    private MockMvc mockMvc;
    
    @MockBean
    private MenuService menuService;
    
    @Test
    void testGetAllMenuItems() throws Exception {
        MenuItem item = new MenuItem();
        item.setId(1L);
        item.setName("Test Pizza");
        item.setPrice(new BigDecimal("12.99"));
        item.setCategory(MenuItem.Category.PIZZA);
        
        List<MenuItem> items = Arrays.asList(item);
        when(menuService.getAvailableMenuItems()).thenReturn(items);
        
        mockMvc.perform(get("/menu"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Test Pizza"));
        
        verify(menuService, times(1)).getAvailableMenuItems();
    }
    
    @Test
    @WithMockUser(authorities = "ADMIN")
    void testCreateMenuItem() throws Exception {
        MenuItem item = new MenuItem();
        item.setId(1L);
        item.setName("New Pizza");
        item.setPrice(new BigDecimal("14.99"));
        
        when(menuService.createMenuItem(any(MenuItem.class))).thenReturn(item);
        
        String json = "{\"name\":\"New Pizza\",\"price\":14.99,\"category\":\"PIZZA\"}";
        
        mockMvc.perform(post("/menu")
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isOk());
    }
}
