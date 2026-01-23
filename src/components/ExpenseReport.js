


import { useState, useEffect } from 'react';
import { API } from '../utils/api';
import { toast } from 'react-toastify';
import './ExpenseReport.css';

export default function ExpenseReport() {
  const [report, setReport] = useState();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load monthly total and insight
  const loadMonthly = async () => {
    try {
      const res = await API.get('expenses/monthly-report?month=1&year=2026');
      setReport(res.data);
      toast.info("📊 Monthly report refreshed!");
    } catch (error) {
      console.error('Failed to load monthly report', error);
      toast.error("Failed to load monthly report");
    }
  };

  // Load all expenses for table and chart
  const loadExpenses = async () => {
    setLoading(true);
    try {
      const res = await API.get('expenses');
      setExpenses(res.data);
    } catch (error) {
      console.error('Failed to load expenses', error);
      toast.error("Failed to load expenses");
    } finally {
      setLoading(false);
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    if (window.confirm('Delete this expense?')) {
      try {
        await API.delete(`expenses/${id}`);
        setExpenses(prevExpenses => prevExpenses.filter(exp => exp.id !== id));
        toast.success("✅ Expense deleted successfully!");
      } catch (error) {
        console.error('Delete failed', error);
        toast.error("❌ Delete failed. Please try again.");
      }
    }
  };

  // Edit expense
  const editExpense = async (expense) => {
    const newTitle = prompt('Edit Title', expense.title);
    const newAmount = prompt('Edit Amount in ₹', expense.amount);
    const newQuantity = prompt('Edit Quantity', expense.quantity || 1);
    
    if (newTitle && newAmount && newQuantity) {
      try {
        const updated = {
          ...expense,
          title: newTitle,
          amount: parseFloat(newAmount),
          quantity: parseInt(newQuantity, 10),
        };
        await API.put(`expenses/${expense.id}`, updated);
        loadExpenses(); // reload table
        toast.success("✅ Expense updated successfully!");
      } catch (error) {
        console.error('Edit failed', error);
        toast.error("❌ Edit failed. Please try again.");
      }
    }
  };

  // Initial load: only expenses (no monthly)
  useEffect(() => {
    loadExpenses();
  }, []);

  // Chart setup
  useEffect(() => {
    const ctx = document.getElementById('expensesChart');
    if (!ctx || !window.Chart || expenses.length === 0) return;

    if (window.expensesChart && typeof window.expensesChart.destroy === 'function') {
      window.expensesChart.destroy();
    }

    window.expensesChart = new window.Chart(ctx, {
      type: 'bar',
      data: {
        labels: expenses.map(exp => exp.category || 'Uncategorized'),
        datasets: [{
          label: 'Amount',
          data: expenses.map(exp => exp.amount || 0),
          backgroundColor: 'rgba(59, 130, 246, 0.6)',
          borderColor: 'rgba(59, 130, 246, 1)',
          borderWidth: 1,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: value => value.toLocaleString(),
            },
          },
        },
        plugins: {
          legend: {
            display: true,
          },
        },
      },
    });
  }, [expenses]);

  // Cleanup chart
  useEffect(() => {
    return () => {
      if (window.expensesChart && typeof window.expensesChart.destroy === 'function') {
        window.expensesChart.destroy();
      }
      delete window.expensesChart;
    };
  }, []);

  return (
    <div className="expense-report-page">
      {/* Title with buttons container */}
      <div className="title-container">
        <h2>Expense Reports</h2>
        <div className="title-buttons">
          <button className="floating-monthly-btn" onClick={loadMonthly} title="AI Monthly Refresh">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.35 0 6.24-2.32 7.21-5.5H17c-.95 2.51-3.14 4.5-5.99 4.5-3.49 0-6.34-2.85-6.34-6.34S8.51 4 12 4c1.95 0 3.73.72 5.12 1.88L17.65 6.35zM20.71 5.29l-1.42 1.42C17.99 8.86 17.25 10.8 17 12.5h3v2h-4v-2h2.5c.25-1.7.98-3.64 2.21-5.21l1.42-1.42 1.41 1.41z"/>
            </svg>
            <span className="btn-tooltip">AI Monthly Refresh</span>
          </button>
          <button className="floating-expenses-btn" onClick={loadExpenses} title="Refresh Expenses">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
            </svg>
            <span className="btn-tooltip">Refresh Expenses</span>
          </button>
        </div>
      </div>
      
      <div className="main-content">
        <div className="summary-section">
          <p><strong>Total ₹{report?.total?.toLocaleString() || '0'}</strong></p>
          {report?.insight && <p>{report.insight}</p>}
        </div>

        <div className="table-section">
          <h3>All Expenses {expenses.length > 0 ? `(${expenses.length})` : ''}</h3>
          {loading ? (
            <p>Loading expenses...</p>
          ) : expenses.length === 0 ? (
            <p>No expenses found. Add some from Add Expense page.</p>
          ) : (
            <table className="expenses-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Quantity</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Vendor</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map(exp => (
                  <tr key={exp.id}>
                    <td>{exp.id}</td>
                    <td>{exp.title}</td>
                    <td>{exp.quantity || 1}</td>
                    <td>₹{(exp.amount || 0).toLocaleString()}</td>
                    <td>{exp.expenseDate}</td>
                    <td>{exp.vendorName || '-'}</td>
                    <td>{exp.category || 'Uncategorized'}</td>
                    <td className="actions-cell">
                      <button onClick={() => editExpense(exp)} className="edit-btn">Edit</button>
                      <button onClick={() => deleteExpense(exp.id)} className="delete-btn">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="chart-section">
          <h3>Expenses by Category Chart</h3>
          {expenses.length === 0 ? (
            <div className="chart-container">
              <p>No data for chart. Add expenses first.</p>
            </div>
          ) : (
            <div className="chart-container">
              <canvas id="expensesChart" width="400" height="300"></canvas>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
