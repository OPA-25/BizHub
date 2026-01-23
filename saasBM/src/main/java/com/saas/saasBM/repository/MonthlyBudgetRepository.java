package com.saas.saasBM.repository;


import com.saas.saasBM.entity.MonthlyBudget;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface MonthlyBudgetRepository extends JpaRepository<MonthlyBudget, Long> {
    Optional<MonthlyBudget> findByMonthAndYear(int month, int year);
}

