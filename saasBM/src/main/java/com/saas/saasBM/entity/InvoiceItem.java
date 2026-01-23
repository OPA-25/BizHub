package com.saas.saasBM.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class InvoiceItem {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne
  private Invoice invoice;

  private Long productId;
  private int quantity;
  private double price;
  private double gstRate;
  /**
   * @return the id
   */
  public Long getId() {
	return id;
  }
  /**
   * @param id the id to set
   */
  public void setId(Long id) {
	this.id = id;
  }
  /**
   * @return the invoice
   */
  public Invoice getInvoice() {
	return invoice;
  }
  /**
   * @param invoice the invoice to set
   */
  public void setInvoice(Invoice invoice) {
	this.invoice = invoice;
  }
  /**
   * @return the productId
   */
  public Long getProductId() {
	return productId;
  }
  /**
   * @param productId the productId to set
   */
  public void setProductId(Long productId) {
	this.productId = productId;
  }
  /**
   * @return the quantity
   */
  public int getQuantity() {
	return quantity;
  }
  /**
   * @param quantity the quantity to set
   */
  public void setQuantity(int quantity) {
	this.quantity = quantity;
  }
  /**
   * @return the price
   */
  public double getPrice() {
	return price;
  }
  /**
   * @param price the price to set
   */
  public void setPrice(double price) {
	this.price = price;
  }
  /**
   * @return the gstRate
   */
  public double getGstRate() {
	return gstRate;
  }
  /**
   * @param gstRate the gstRate to set
   */
  public void setGstRate(double gstRate) {
	this.gstRate = gstRate;
  }
  
  
}

