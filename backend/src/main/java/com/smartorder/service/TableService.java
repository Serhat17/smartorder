package com.smartorder.service;

import com.smartorder.model.RestaurantTable;
import com.smartorder.repository.RestaurantTableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class TableService {
    
    @Autowired
    private RestaurantTableRepository tableRepository;
    
    public List<RestaurantTable> getAllTables() {
        return tableRepository.findAll();
    }
    
    public RestaurantTable getTableById(Long id) {
        return tableRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Table not found: " + id));
    }
    
    public RestaurantTable getTableByQrCode(String qrCode) {
        return tableRepository.findByQrCode(qrCode)
                .orElseThrow(() -> new RuntimeException("Table not found for QR code: " + qrCode));
    }
    
    public RestaurantTable createTable(RestaurantTable table) {
        if (table.getQrCode() == null || table.getQrCode().isEmpty()) {
            table.setQrCode(UUID.randomUUID().toString());
        }
        return tableRepository.save(table);
    }
    
    public RestaurantTable updateTable(Long id, RestaurantTable table) {
        RestaurantTable existing = getTableById(id);
        existing.setTableNumber(table.getTableNumber());
        existing.setCapacity(table.getCapacity());
        existing.setStatus(table.getStatus());
        return tableRepository.save(existing);
    }
    
    public void deleteTable(Long id) {
        tableRepository.deleteById(id);
    }
}
