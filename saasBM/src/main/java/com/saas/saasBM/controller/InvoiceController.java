package com.saas.saasBM.controller;

import com.saas.saasBM.entity.Inventory;
import com.saas.saasBM.entity.Invoice;
import com.saas.saasBM.repository.InventoryRepository;
import com.saas.saasBM.repository.InvoiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/invoice")
@CrossOrigin(origins = "http://localhost:3000")
public class InvoiceController {

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private InventoryRepository inventoryRepository;

    @PostMapping("/create")
    public ResponseEntity<?> createInvoice(@RequestBody InvoiceRequest request) {

        // 1️⃣ Save Invoice
        Invoice invoice = new Invoice();
        invoice.setInvoiceNumber("INV-" + System.currentTimeMillis());
        invoice.setCustomerName(request.getCustomer().getName());
        invoice.setCustomerMobile(request.getCustomer().getMobile());
        invoice.setCustomerGstin(request.getCustomer().getGstin());
        invoice.setTotalAmount(request.getTotalAmount());
        invoice.setPaidAmount(request.getPayment().getPaidAmount());
        invoice.setPaymentMode(request.getPayment().getMode());
        invoice.setStatus(
                request.getPayment().getPaidAmount() >= request.getTotalAmount()
                        ? "PAID" : "PARTIAL"
        );
        invoice.setCreatedAt(LocalDateTime.now());

        invoiceRepository.save(invoice);

        // 2️⃣ Reduce Inventory Stock (IMPORTANT PART)
        request.getItems().forEach(item -> {
            Inventory inv = inventoryRepository.findById(item.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            if (inv.getQuantity() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for " + inv.getName());
            }

            inv.setQuantity(inv.getQuantity() - item.getQuantity());
            inv.setSalesCount(inv.getSalesCount() + item.getQuantity());

            inventoryRepository.save(inv);
        });

        return ResponseEntity.ok("Invoice created successfully");
    }
}
