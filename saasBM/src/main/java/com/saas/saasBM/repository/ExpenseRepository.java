package com.saas.saasBM.repository;


import com.saas.saasBM.entity.Expense;
import org.springframework.data.jpa.repository.*;
import java.time.LocalDate;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    @Query("SELECT SUM(e.amount) FROM Expense e WHERE MONTH(e.expenseDate)=:m AND YEAR(e.expenseDate)=:y")
    Double getMonthlyTotal(int m, int y);

    List<Expense> findByExpenseDateBetween(LocalDate start, LocalDate end);
}
