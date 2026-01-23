//package com.saas.saasBM.entity;
//
//
//import jakarta.persistence.*;
//import java.time.LocalDate;
//
//@Entity
//@Table(name="expense")
//public class Expense {
//    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
//    private Long id;
//    private String title;
//    private Double amount;
//    private LocalDate expenseDate;
//    private String category;
//    private String vendorName;
//    private String receiptUrl;
//    private boolean isRecurring;
//	/**
//	 * @return the id
//	 */
//	public Long getId() {
//		return id;
//	}
//	/**
//	 * @param id the id to set
//	 */
//	public void setId(Long id) {
//		this.id = id;
//	}
//	/**
//	 * @return the title
//	 */
//	public String getTitle() {
//		return title;
//	}
//	/**
//	 * @param title the title to set
//	 */
//	public void setTitle(String title) {
//		this.title = title;
//	}
//	/**
//	 * @return the amount
//	 */
//	public Double getAmount() {
//		return amount;
//	}
//	/**
//	 * @param amount the amount to set
//	 */
//	public void setAmount(Double amount) {
//		this.amount = amount;
//	}
//	/**
//	 * @return the expenseDate
//	 */
//	public LocalDate getExpenseDate() {
//		return expenseDate;
//	}
//	/**
//	 * @param expenseDate the expenseDate to set
//	 */
//	public void setExpenseDate(LocalDate expenseDate) {
//		this.expenseDate = expenseDate;
//	}
//	/**
//	 * @return the category
//	 */
//	public String getCategory() {
//		return category;
//	}
//	/**
//	 * @param category the category to set
//	 */
//	public void setCategory(String category) {
//		this.category = category;
//	}
//	/**
//	 * @return the vendorName
//	 */
//	public String getVendorName() {
//		return vendorName;
//	}
//	/**
//	 * @param vendorName the vendorName to set
//	 */
//	public void setVendorName(String vendorName) {
//		this.vendorName = vendorName;
//	}
//	/**
//	 * @return the receiptUrl
//	 */
//	public String getReceiptUrl() {
//		return receiptUrl;
//	}
//	/**
//	 * @param receiptUrl the receiptUrl to set
//	 */
//	public void setReceiptUrl(String receiptUrl) {
//		this.receiptUrl = receiptUrl;
//	}
//	/**
//	 * @return the isRecurring
//	 */
//	public boolean isRecurring() {
//		return isRecurring;
//	}
//	/**
//	 * @param isRecurring the isRecurring to set
//	 */
//	public void setRecurring(boolean isRecurring) {
//		this.isRecurring = isRecurring;
//	}
//    
//}



package com.saas.saasBM.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name="expense")
public class Expense {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private String title;
    private Double amount;
    private Integer quantity; // NEW
    private LocalDate expenseDate;
    private String category;
    private String vendorName;
    private String receiptUrl;
    private boolean isRecurring;

    // --- Getters and Setters ---

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public LocalDate getExpenseDate() { return expenseDate; }
    public void setExpenseDate(LocalDate expenseDate) { this.expenseDate = expenseDate; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getVendorName() { return vendorName; }
    public void setVendorName(String vendorName) { this.vendorName = vendorName; }

    public String getReceiptUrl() { return receiptUrl; }
    public void setReceiptUrl(String receiptUrl) { this.receiptUrl = receiptUrl; }

    public boolean isRecurring() { return isRecurring; }
    public void setRecurring(boolean isRecurring) { this.isRecurring = isRecurring; }
}
