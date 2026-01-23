package com.saas.saasBM.service;



import com.saas.saasBM.ai.*;
import com.saas.saasBM.entity.*;
import com.saas.saasBM.repository.*;
import org.springframework.stereotype.Service;


import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
//@Service
//public class ExpenseService {
//
//    private final ExpenseRepository expenseRepo;
//    private final MonthlyBudgetRepository budgetRepo;
//    private final LanguageAIClient languageAI;
//    private final OpenAIClient openAI;
//
//    public ExpenseService(ExpenseRepository expenseRepo,
//                          MonthlyBudgetRepository budgetRepo,
//                          LanguageAIClient languageAI,
//                          OpenAIClient openAI) {
//        this.expenseRepo = expenseRepo;
//        this.budgetRepo = budgetRepo;
//        this.languageAI = languageAI;
//        this.openAI = openAI;
//    }
//
//    public Expense addExpense(Expense expense) {
//        if (expense.getCategory() == null || expense.getCategory().isEmpty()) {
//            expense.setCategory(languageAI.classifyExpense(expense.getTitle()));
//        }
//        expense.setExpenseDate(LocalDate.now());
//        return expenseRepo.save(expense);
//    }
//
//    public Double getMonthlyTotal(int month, int year) {
//        Double total = expenseRepo.getMonthlyTotal(month, year);
//        return total == null ? 0 : total;
//    }
//
//    public String getMonthlyInsight(int month, int year) {
//        double total = getMonthlyTotal(month, year);
//
//        // Over-budget alert
//        String alert = "";
//        budgetRepo.findByMonthAndYear(month, year).ifPresent(budget -> {
//            if (total > budget.getBudgetAmount()) {
//                alert.concat("⚠️ Over Budget! ");
//            }
//        });
//
//        return openAI.generateInsight(total) + " " + alert;
//    }
//
//    public MonthlyBudget setMonthlyBudget(MonthlyBudget budget) {
//        return budgetRepo.save(budget);
//    }
//    
//    public List<Expense> getAllExpenses() {
//        return expenseRepo.findAll();
//    }
//
//    public void deleteExpense(Long id) {
//        expenseRepo.deleteById(id);
//    }
//
//    public Expense updateExpense(Long id, Expense expenseDetails) {
//        Expense expense = expenseRepo.findById(id).orElseThrow();
//        expense.setTitle(expenseDetails.getTitle());
//        expense.setAmount(expenseDetails.getAmount());
//        // Update other fields...
//        return expenseRepo.save(expense);
//    }
//
//    
//}
//
@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepo;
    private final MonthlyBudgetRepository budgetRepo;
    private final LanguageAIClient languageAI;
    private final OpenAIClient openAI;

    public ExpenseService(ExpenseRepository expenseRepo,
                          MonthlyBudgetRepository budgetRepo,
                          LanguageAIClient languageAI,
                          OpenAIClient openAI) {
        this.expenseRepo = expenseRepo;
        this.budgetRepo = budgetRepo;
        this.languageAI = languageAI;
        this.openAI = openAI;
    }

    // Add a new expense
    public Expense addExpense(Expense expense) {
        // AI-based category detection if category not provided
        if (expense.getCategory() == null || expense.getCategory().isEmpty()) {
            expense.setCategory(languageAI.classifyExpense(expense.getTitle()));
        }

        // Set current date if not provided
        if (expense.getExpenseDate() == null) {
            expense.setExpenseDate(LocalDate.now());
        }

        // Ensure quantity is at least 1
        if (expense.getQuantity() == null || expense.getQuantity() < 1) {
            expense.setQuantity(1);
        }

        return expenseRepo.save(expense);
    }

    // Update existing expense
    public Expense updateExpense(Long id, Expense expenseDetails) {
        Expense expense = expenseRepo.findById(id).orElseThrow(() ->
                new RuntimeException("Expense not found with ID: " + id)
        );

        expense.setTitle(expenseDetails.getTitle());
        expense.setAmount(expenseDetails.getAmount());
        expense.setQuantity(expenseDetails.getQuantity() != null ? expenseDetails.getQuantity() : 1);
        expense.setVendorName(expenseDetails.getVendorName());
        expense.setCategory(expenseDetails.getCategory());
        expense.setRecurring(expenseDetails.isRecurring());
        expense.setReceiptUrl(expenseDetails.getReceiptUrl());
        expense.setExpenseDate(expenseDetails.getExpenseDate() != null ? expenseDetails.getExpenseDate() : LocalDate.now());

        return expenseRepo.save(expense);
    }

    // Get all expenses
    public List<Expense> getAllExpenses() {
        return expenseRepo.findAll();
    }

    // Delete an expense
    public void deleteExpense(Long id) {
        expenseRepo.deleteById(id);
    }

    // Get total expense for a month
    public Double getMonthlyTotal(int month, int year) {
        Double total = expenseRepo.getMonthlyTotal(month, year);
        return total != null ? total : 0;
    }

    // Generate monthly insight with over-budget alert
    public String getMonthlyInsight(int month, int year) {
        double total = getMonthlyTotal(month, year);

        String alert = "";
        Optional<MonthlyBudget> optionalBudget = budgetRepo.findByMonthAndYear(month, year);
        if (optionalBudget.isPresent() && total > optionalBudget.get().getBudgetAmount()) {
            alert = "⚠️ Over Budget!";
        }

        return openAI.generateInsight(total) + " " + alert;
    }

    // Set monthly budget
    public MonthlyBudget setMonthlyBudget(MonthlyBudget budget) {
        return budgetRepo.save(budget);
    }
    public Double getTotalExpenses() {
        return expenseRepo.findAll()
                .stream()
                .mapToDouble(e -> e.getAmount() != null ? e.getAmount() : 0)
                .sum();
    }

    public List<Expense> getRecentExpenses() {
        return expenseRepo.findAll()
                .stream()
                .sorted((a, b) -> b.getExpenseDate().compareTo(a.getExpenseDate()))
                .limit(5)
                .toList();
    }

}