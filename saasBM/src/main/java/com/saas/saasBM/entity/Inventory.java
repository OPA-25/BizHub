//
//
//package com.saas.saasBM.entity;
//
////import com.fasterxml.jackson.annotation.JsonIgnore;
////import jakarta.persistence.*;
////import java.util.Date;
////
////@Entity
////@Table(name = "inventory")
////public class Inventory {
////
////    @Id
////    @GeneratedValue(strategy = GenerationType.IDENTITY)
////    private Long id;
////
////    private String name;
////
////    // ✅ FIX: prevent Hibernate from joining missing tables
////    @ManyToOne(fetch = FetchType.LAZY)
////    @JoinColumn(name = "category_id", insertable = false, updatable = false)
////    @JsonIgnore
////    private ProductCategory category;
////
////    @ManyToOne(fetch = FetchType.LAZY)
////    @JoinColumn(name = "supplier_id", insertable = false, updatable = false)
////    @JsonIgnore
////    private Supplier supplier;
////
////    private int quantity;
////    private double price;
////    private double gstRate;
////    private Date expiryDate;
////    private String batchNumber;
////    private int salesCount;
////    private String imageUrl;
////
////    // ---------- GETTERS & SETTERS ----------
////
////    public Long getId() {
////        return id;
////    }
////
////    public void setId(Long id) {
////        this.id = id;
////    }
////
////    public String getName() {
////        return name;
////    }
////
////    public void setName(String name) {
////        this.name = name;
////    }
////
////    public ProductCategory getCategory() {
////        return category;
////    }
////
////    public void setCategory(ProductCategory category) {
////        this.category = category;
////    }
////
////    public Supplier getSupplier() {
////        return supplier;
////    }
////
////    public void setSupplier(Supplier supplier) {
////        this.supplier = supplier;
////    }
////
////    public int getQuantity() {
////        return quantity;
////    }
////
////    public void setQuantity(int quantity) {
////        this.quantity = quantity;
////    }
////
////    public double getPrice() {
////        return price;
////    }
////
////    public void setPrice(double price) {
////        this.price = price;
////    }
////
////    public double getGstRate() {
////        return gstRate;
////    }
////
////    public void setGstRate(double gstRate) {
////        this.gstRate = gstRate;
////    }
////
////    public Date getExpiryDate() {
////        return expiryDate;
////    }
////
////    public void setExpiryDate(Date expiryDate) {
////        this.expiryDate = expiryDate;
////    }
////
////    public String getBatchNumber() {
////        return batchNumber;
////    }
////
////    public void setBatchNumber(String batchNumber) {
////        this.batchNumber = batchNumber;
////    }
////
////    public int getSalesCount() {
////        return salesCount;
////    }
////
////    public void setSalesCount(int salesCount) {
////        this.salesCount = salesCount;
////    }  
////
////    public String getImageUrl() {
////        return imageUrl;
////    } 
////
////    public void setImageUrl(String imageUrl) {
////        this.imageUrl = imageUrl;
////    }
////}
//


package com.saas.saasBM.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.util.Date;

@Entity
@Table(name = "inventory")
public class Inventory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", insertable = false, updatable = false)
    @JsonIgnore
    private ProductCategory category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "supplier_id", insertable = false, updatable = false)
    @JsonIgnore
    private Supplier supplier;

    private int quantity;
    private double price;
    private double gstRate;
    private Date expiryDate;
    private String batchNumber;
    private int salesCount;
    private String imageUrl;

    // ---------- GETTERS & SETTERS ----------

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public ProductCategory getCategory() {
        return category;
    }

    public void setCategory(ProductCategory category) {
        this.category = category;
    }

    public Supplier getSupplier() {
        return supplier;
    }

    public void setSupplier(Supplier supplier) {
        this.supplier = supplier;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public double getGstRate() {
        return gstRate;
    }

    public void setGstRate(double gstRate) {
        this.gstRate = gstRate;
    }

    public Date getExpiryDate() {
        return expiryDate;
    }

    public void setExpiryDate(Date expiryDate) {
        this.expiryDate = expiryDate;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public int getSalesCount() {
        return salesCount;
    }

    public void setSalesCount(int salesCount) {
        this.salesCount = salesCount;
    }  

    public String getImageUrl() {
        return imageUrl;
    } 

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}
