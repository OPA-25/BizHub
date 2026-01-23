package com.saas.saasBM.dto;


import java.util.List;

public class BulkStockUpdateRequest {
    private List<BulkStockUpdateItem> items;
    
    public List<BulkStockUpdateItem> getItems() { return items; }
    public void setItems(List<BulkStockUpdateItem> items) { this.items = items; }
}
