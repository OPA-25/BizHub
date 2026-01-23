package com.saas.saasBM.dto;





public class BulkStockUpdateItem {
    private Long id;
    private Integer newQuantity;
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getNewQuantity() { return newQuantity; }
    public void setNewQuantity(Integer newQuantity) { this.newQuantity = newQuantity; }
}
