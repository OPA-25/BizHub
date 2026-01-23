//
//
//package com.saas.saasBM.controller;
//
//import com.saas.saasBM.entity.Inventory;
//import com.saas.saasBM.repository.InventoryRepository;
//import org.apache.commons.csv.CSVFormat;
//import org.apache.commons.csv.CSVPrinter;
//import org.springframework.beans.factory.annotation.Autowired; 
//import org.springframework.data.domain.Page;
//import org.springframework.data.domain.PageRequest;
//import org.springframework.data.domain.Pageable;
//import org.springframework.data.domain.Sort;
//import org.springframework.http.HttpHeaders;
//import org.springframework.http.HttpStatus;
//import org.springframework.http.MediaType;
//import org.springframework.http.ResponseEntity;
//import org.springframework.transaction.annotation.Transactional;
//import org.springframework.web.bind.annotation.*;
//import org.springframework.web.server.ResponseStatusException;
//
//import java.io.IOException;
//import java.io.StringWriter;
//import java.nio.charset.StandardCharsets;
//import java.time.LocalDateTime;
//import java.time.format.DateTimeFormatter;
//import java.util.*;
//
//@RestController
//@RequestMapping("/api/inventory")
//@CrossOrigin(origins = "http://localhost:3000")
//public class InventoryController {
//
//    @Autowired
//    private InventoryRepository inventoryRepository;
//    
//    // 👈 ALL YOUR EXISTING ENDPOINTS (UNCHANGED)
//    @GetMapping("/all")
//    public List<Inventory> getAllInventory() {
//        return inventoryRepository.findAll();
//    }
//
//    @PostMapping("/add")
//    public Inventory addInventory(@RequestBody Inventory inventory) {
//        return inventoryRepository.save(inventory);
//    }
//
//    @PutMapping("/update/{id}")
//    public Inventory updateInventory(@PathVariable Long id, @RequestBody Inventory updated) {
//        Inventory inv = inventoryRepository.findById(id).orElseThrow();
//        inv.setName(updated.getName());
//        inv.setCategory(updated.getCategory());
//        inv.setSupplier(updated.getSupplier());
//        inv.setQuantity(updated.getQuantity());
//        inv.setPrice(updated.getPrice());
//        inv.setGstRate(updated.getGstRate());
//        inv.setExpiryDate(updated.getExpiryDate());
//        inv.setBatchNumber(updated.getBatchNumber());
//        inv.setImageUrl(updated.getImageUrl());
//        return inventoryRepository.save(inv);
//    }
//
//    @DeleteMapping("/delete/{id}")
//    public void deleteInventory(@PathVariable Long id) {
//        inventoryRepository.deleteById(id);
//    }
//
//    @PutMapping("/purchase/{id}")
//    public Inventory purchaseItem(@PathVariable Long id, @RequestParam(defaultValue = "1") int quantity) {
//        Inventory inv = inventoryRepository.findById(id).orElseThrow(() -> 
//            new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found"));
//        if (inv.getQuantity() < quantity) {
//            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Insufficient stock");
//        }
//        inv.setQuantity(inv.getQuantity() - quantity);
//        Integer currentSales = inv.getSalesCount();
//        inv.setSalesCount((currentSales != null ? currentSales : 0) + quantity);
//        return inventoryRepository.save(inv);
//    }
//
//    @PostMapping("/checkout")
//    @Transactional
//    public ResponseEntity<?> checkout(@RequestBody Map<String, Object>[] items) {
//        try {
//            double total = 0;
//            int processed = 0;
//            
//            for (Map<String, Object> item : items) {
//                Long id = ((Number) item.get("id")).longValue();
//                int quantity = ((Number) item.get("quantity")).intValue();
//                double price = ((Number) item.get("price")).doubleValue();
//                
//                Inventory inv = inventoryRepository.findById(id)
//                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found: " + id));
//                
//                if (inv.getQuantity() < quantity) {
//                    return ResponseEntity.status(HttpStatus.CONFLICT)
//                        .body("Insufficient stock for " + inv.getName() + 
//                              " (Available: " + inv.getQuantity() + 
//                              ", Requested: " + quantity + ")");
//                }
//                
//                inv.setQuantity(inv.getQuantity() - quantity);
//                Integer currentSales = inv.getSalesCount();
//                inv.setSalesCount((currentSales != null ? currentSales : 0) + quantity);
//                inventoryRepository.save(inv);
//                
//                total += price * quantity;
//                processed++;
//            }
//            
//            Map<String, Object> response = new HashMap<>();
//            response.put("total", total);
//            response.put("message", "Checkout successful");
//            response.put("itemsProcessed", processed);
//            
//            return ResponseEntity.ok(response);
//        } catch (Exception e) {
//            return ResponseEntity.badRequest().body("Checkout failed: " + e.getMessage());
//        }
//    }
//
//    @GetMapping("/paginated")
//    public ResponseEntity<Map<String, Object>> getInventoryPaginated(
//        @RequestParam(defaultValue = "0") int page,
//        @RequestParam(defaultValue = "25") int size,
//        @RequestParam(defaultValue = "id") String sortBy
//    ) {
//        try {
//            Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy));
//            Page<Inventory> inventoryPage = inventoryRepository.findAll(pageable);
//            
//            Map<String, Object> response = new HashMap<>();
//            response.put("content", inventoryPage.getContent());
//            response.put("page", inventoryPage.getNumber());
//            response.put("size", inventoryPage.getSize());
//            response.put("totalElements", inventoryPage.getTotalElements());
//            response.put("totalPages", inventoryPage.getTotalPages());
//            response.put("first", inventoryPage.isFirst());
//            response.put("last", inventoryPage.isLast());
//            
//            return ResponseEntity.ok(response);
//        } catch (Exception e) {
//            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
//        }
//    }
//
//    // 👈 FIXED CSV EXPORT ENDPOINT
//    @GetMapping("/export-csv")
//    public ResponseEntity<byte[]> exportInventoryCsv() throws IOException {
//        StringWriter writer = new StringWriter();
//        CSVPrinter csvPrinter = new CSVPrinter(writer, CSVFormat.DEFAULT.withHeader(
//            "ID", "Name", "Category", "Supplier", "Quantity", "Price", "GST Rate", 
//            "Batch Number", "Expiry Date", "Image URL", "Sales Count"
//        ));
//        
//        List<Inventory> allInventory = inventoryRepository.findAll();
//        for (Inventory inv : allInventory) {
//            csvPrinter.printRecord(
//                inv.getId(),
//                inv.getName(),
//                inv.getCategory(),
//                inv.getSupplier(),
//                inv.getQuantity(),
//                inv.getPrice(),
//                inv.getGstRate(),
//                inv.getBatchNumber(),
//                inv.getExpiryDate(),
//                inv.getImageUrl(),
//                inv.getSalesCount()
//            );
//        }
//        
//        csvPrinter.flush();
//        byte[] csvBytes = writer.toString().getBytes(StandardCharsets.UTF_8);
//        
//        HttpHeaders headers = new HttpHeaders();
//        headers.setContentType(MediaType.parseMediaType("text/csv"));
//        headers.setContentDispositionFormData("attachment", 
//            "inventory_" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss")) + ".csv");
//        
//        return ResponseEntity.ok()
//            .headers(headers)
//            .body(csvBytes);
//    }
//    
//    
//}


package com.saas.saasBM.controller;

import com.saas.saasBM.entity.Inventory;
import com.saas.saasBM.repository.InventoryRepository;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVPrinter;
import org.springframework.beans.factory.annotation.Autowired; 
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.io.StringWriter;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = "http://localhost:3000")
public class InventoryController {

    @Autowired
    private InventoryRepository inventoryRepository;
    
    // 👈 ALL YOUR EXISTING ENDPOINTS (UNCHANGED)
    @GetMapping("/all")
    public List<Inventory> getAllInventory() {
        return inventoryRepository.findAll();
    }

    @PostMapping("/add")
    public Inventory addInventory(@RequestBody Inventory inventory) {
        return inventoryRepository.save(inventory);
    }

    @PutMapping("/update/{id}")
    public Inventory updateInventory(@PathVariable Long id, @RequestBody Inventory updated) {
        Inventory inv = inventoryRepository.findById(id).orElseThrow();
        inv.setName(updated.getName());
        inv.setCategory(updated.getCategory());
        inv.setSupplier(updated.getSupplier());
        inv.setQuantity(updated.getQuantity());
        inv.setPrice(updated.getPrice());
        inv.setGstRate(updated.getGstRate());
        inv.setExpiryDate(updated.getExpiryDate());
        inv.setBatchNumber(updated.getBatchNumber());
        inv.setImageUrl(updated.getImageUrl());
        return inventoryRepository.save(inv);
    }

    @DeleteMapping("/delete/{id}")
    public void deleteInventory(@PathVariable Long id) {
        inventoryRepository.deleteById(id);
    }

    @PutMapping("/purchase/{id}")
    public Inventory purchaseItem(@PathVariable Long id, @RequestParam(defaultValue = "1") int quantity) {
        Inventory inv = inventoryRepository.findById(id).orElseThrow(() -> 
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found"));
        if (inv.getQuantity() < quantity) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Insufficient stock");
        }
        inv.setQuantity(inv.getQuantity() - quantity);
        Integer currentSales = inv.getSalesCount();
        inv.setSalesCount((currentSales != null ? currentSales : 0) + quantity);
        return inventoryRepository.save(inv);
    }

    @PostMapping("/checkout")
    @Transactional
    public ResponseEntity<?> checkout(@RequestBody Map<String, Object>[] items) {
        try {
            double total = 0;
            int processed = 0;
            
            for (Map<String, Object> item : items) {
                Long id = ((Number) item.get("id")).longValue();
                int quantity = ((Number) item.get("quantity")).intValue();
                double price = ((Number) item.get("price")).doubleValue();
                
                Inventory inv = inventoryRepository.findById(id)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found: " + id));
                
                if (inv.getQuantity() < quantity) {
                    return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("Insufficient stock for " + inv.getName() + 
                              " (Available: " + inv.getQuantity() + 
                              ", Requested: " + quantity + ")");
                }
                
                inv.setQuantity(inv.getQuantity() - quantity);
                Integer currentSales = inv.getSalesCount();
                inv.setSalesCount((currentSales != null ? currentSales : 0) + quantity);
                inventoryRepository.save(inv);
                
                total += price * quantity;
                processed++;
            }
            
            Map<String, Object> response = new HashMap<>();
            response.put("total", total);
            response.put("message", "Checkout successful");
            response.put("itemsProcessed", processed);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Checkout failed: " + e.getMessage());
        }
    }

    @GetMapping("/paginated")
    public ResponseEntity<Map<String, Object>> getInventoryPaginated(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "25") int size,
        @RequestParam(defaultValue = "id") String sortBy
    ) {
        try {
            Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy));
            Page<Inventory> inventoryPage = inventoryRepository.findAll(pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("content", inventoryPage.getContent());
            response.put("page", inventoryPage.getNumber());
            response.put("size", inventoryPage.getSize());
            response.put("totalElements", inventoryPage.getTotalElements());
            response.put("totalPages", inventoryPage.getTotalPages());
            response.put("first", inventoryPage.isFirst());
            response.put("last", inventoryPage.isLast());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // 👈 FIXED CSV EXPORT ENDPOINT
    @GetMapping("/export-csv")
    public ResponseEntity<byte[]> exportInventoryCsv() throws IOException {
        StringWriter writer = new StringWriter();
        CSVPrinter csvPrinter = new CSVPrinter(writer, CSVFormat.DEFAULT.withHeader(
            "ID", "Name", "Category", "Supplier", "Quantity", "Price", "GST Rate", 
            "Batch Number", "Expiry Date", "Image URL", "Sales Count"
        ));
        
        List<Inventory> allInventory = inventoryRepository.findAll();
        for (Inventory inv : allInventory) {
            csvPrinter.printRecord(
                inv.getId(),
                inv.getName(),
                inv.getCategory(),
                inv.getSupplier(),
                inv.getQuantity(),
                inv.getPrice(),
                inv.getGstRate(),
                inv.getBatchNumber(),
                inv.getExpiryDate(),
                inv.getImageUrl(),
                inv.getSalesCount()
            );
        }
        
        csvPrinter.flush();
        byte[] csvBytes = writer.toString().getBytes(StandardCharsets.UTF_8);
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType("text/csv"));
        headers.setContentDispositionFormData("attachment", 
            "inventory_" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss")) + ".csv");
        
        return ResponseEntity.ok()
            .headers(headers)
            .body(csvBytes);
    }
}
