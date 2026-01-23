package com.saas.saasBM.entity;


import jakarta.persistence.*;

@Entity
@Table(name="monthly_budget")
public class MonthlyBudget {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private int month;
    private int year;
    private double budgetAmount;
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
	 * @return the month
	 */
	public int getMonth() {
		return month;
	}
	/**
	 * @param month the month to set
	 */
	public void setMonth(int month) {
		this.month = month;
	}
	/**
	 * @return the year
	 */
	public int getYear() {
		return year;
	}
	/**
	 * @param year the year to set
	 */
	public void setYear(int year) {
		this.year = year;
	}
	/**
	 * @return the budgetAmount
	 */
	public double getBudgetAmount() {
		return budgetAmount;
	}
	/**
	 * @param budgetAmount the budgetAmount to set
	 */
	public void setBudgetAmount(double budgetAmount) {
		this.budgetAmount = budgetAmount;
	}
    
}
