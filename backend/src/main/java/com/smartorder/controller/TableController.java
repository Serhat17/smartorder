package com.smartorder.controller;

import com.smartorder.model.RestaurantTable;
import com.smartorder.service.TableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tables")
@CrossOrigin(origins = "*")
public class TableController {
    
    @Autowired
    private TableService tableService;
    
    @GetMapping
    @PreAuthorize("hasAnyAuthority('WAITER', 'ADMIN')")
    public ResponseEntity<List<RestaurantTable>> getAllTables() {
        return ResponseEntity.ok(tableService.getAllTables());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<RestaurantTable> getTableById(@PathVariable Long id) {
        return ResponseEntity.ok(tableService.getTableById(id));
    }
    
    @GetMapping("/qr/{qrCode}")
    public ResponseEntity<RestaurantTable> getTableByQrCode(@PathVariable String qrCode) {
        return ResponseEntity.ok(tableService.getTableByQrCode(qrCode));
    }
    
    @PostMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<RestaurantTable> createTable(@RequestBody RestaurantTable table) {
        return ResponseEntity.ok(tableService.createTable(table));
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('WAITER', 'ADMIN')")
    public ResponseEntity<RestaurantTable> updateTable(@PathVariable Long id, @RequestBody RestaurantTable table) {
        return ResponseEntity.ok(tableService.updateTable(id, table));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Void> deleteTable(@PathVariable Long id) {
        tableService.deleteTable(id);
        return ResponseEntity.noContent().build();
    }
}
