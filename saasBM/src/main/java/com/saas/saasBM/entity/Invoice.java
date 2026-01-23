package com.saas.saasBM.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Invoice {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String invoiceNumber;
  private String customerName;
  private String customerMobile;
  private String customerGstin;

  private Double totalAmount;
  private Double paidAmount;
  private String paymentMode;
  private String status;

  private LocalDateTime createdAt;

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
   * @return the invoiceNumber
   */
  public String getInvoiceNumber() {
	return invoiceNumber;
  }

  /**
   * @param invoiceNumber the invoiceNumber to set
   */
  public void setInvoiceNumber(String invoiceNumber) {
	this.invoiceNumber = invoiceNumber;
  }

  /**
   * @return the customerName
   */
  public String getCustomerName() {
	return customerName;
  }

  /**
   * @param customerName the customerName to set
   */
  public void setCustomerName(String customerName) {
	this.customerName = customerName;
  }

  /**
   * @return the customerMobile
   */
  public String getCustomerMobile() {
	return customerMobile;
  }

  /**
   * @param customerMobile the customerMobile to set
   */
  public void setCustomerMobile(String customerMobile) {
	this.customerMobile = customerMobile;
  }

  /**
   * @return the customerGstin
   */
  public String getCustomerGstin() {
	return customerGstin;
  }

  /**
   * @param customerGstin the customerGstin to set
   */
  public void setCustomerGstin(String customerGstin) {
	this.customerGstin = customerGstin;
  }

  /**
   * @return the totalAmount
   */
  public Double getTotalAmount() {
	return totalAmount;
  }

  /**
   * @param totalAmount the totalAmount to set
   */
  public void setTotalAmount(Double totalAmount) {
	this.totalAmount = totalAmount;
  }

  /**
   * @return the paidAmount
   */
  public Double getPaidAmount() {
	return paidAmount;
  }

  /**
   * @param paidAmount the paidAmount to set
   */
  public void setPaidAmount(Double paidAmount) {
	this.paidAmount = paidAmount;
  }

  /**
   * @return the paymentMode
   */
  public String getPaymentMode() {
	return paymentMode;
  }

  /**
   * @param paymentMode the paymentMode to set
   */
  public void setPaymentMode(String paymentMode) {
	this.paymentMode = paymentMode;
  }

  /**
   * @return the status
   */
  public String getStatus() {
	return status;
  }

  /**
   * @param status the status to set
   */
  public void setStatus(String status) {
	this.status = status;
  }

  /**
   * @return the createdAt
   */
  public LocalDateTime getCreatedAt() {
	return createdAt;
  }

  /**
   * @param createdAt the createdAt to set
   */
  public void setCreatedAt(LocalDateTime createdAt) {
	this.createdAt = createdAt;
  }
  
  
}

