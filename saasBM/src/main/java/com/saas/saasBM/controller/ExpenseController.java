package com.saas.saasBM.controller;



import com.saas.saasBM.entity.*;
import com.saas.saasBM.service.ExpenseService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin
public class ExpenseController {

    private final ExpenseService service;
    public ExpenseController(ExpenseService service) { this.service = service; }

    @PostMapping
    public Expense addExpense(@RequestBody Expense expense) { return service.addExpense(expense); }

    @GetMapping("/monthly-report")
    public Map<String,Object> monthlyReport(@RequestParam int month,@RequestParam int year){
        Map<String,Object> res = new HashMap<>();
        res.put("total", service.getMonthlyTotal(month, year));
        res.put("insight", service.getMonthlyInsight(month, year));
        return res;
    }

    @PostMapping("/budget")
    public MonthlyBudget setBudget(@RequestBody MonthlyBudget budget){ return service.setMonthlyBudget(budget); }
    
    @GetMapping
    public List<Expense> getAllExpenses() {
        return service.getAllExpenses();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id) {
        service.deleteExpense(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
    public Expense updateExpense(@PathVariable Long id, @RequestBody Expense expense) {
        return service.updateExpense(id, expense);
    }
 // controller/ExpenseController.java
    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        Map<String, Object> res = new HashMap<>();
        res.put("totalExpenses", service.getTotalExpenses());
        res.put("recentExpenses", service.getRecentExpenses());
        return res;
    }


}

