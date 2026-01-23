


import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
// import "./BusinessPortfolio.css";
import "./Dashboard.css";


function BusinessPortfolio() {
  const [stats, setStats] = useState({
    totalRevenue: 125642,
    totalExpenses: 82500,
    activeUsers: 247,
    totalInventory: 342
  });
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    loadBusinessPortfolio();
    const handleStorageChange = () => loadBusinessPortfolio();
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", loadBusinessPortfolio);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", loadBusinessPortfolio);
    };
  }, []);

  const loadBusinessPortfolio = async () => {
    try {
      const totalRevenue = parseFloat(localStorage.getItem("totalRevenue") || "125642");
      const res = await fetch("http://localhost:9090/api/expenses/summary");
      const expensesData = await res.json();
      const totalInventory = parseInt(localStorage.getItem("totalInventory") || "342");

      setStats({
        totalRevenue,
        totalExpenses: expensesData.totalExpenses || 82500,
        activeUsers: 247,
        totalInventory
      });

      const activity = JSON.parse(localStorage.getItem("recentActivity") || "[]");
      setRecentActivity(activity);
    } catch (err) {
      console.error("Business Portfolio load failed", err);
    }
  };

  const maxRevenue = 200000;
  const revenuePercent = Math.min((stats.totalRevenue / maxRevenue) * 100, 100);

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <h1>Business Portfolio</h1>
          <p>
            Real-time business insights{" "}
            <span className="live-indicator">● LIVE</span>
          </p>
        </div>

        {/* KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card revenue-kpi">
            <div className="kpi-icon">₹</div>
            <div className="kpi-content">
              <div className="kpi-label">Total Revenue</div>
              <div className="kpi-value">{stats.totalRevenue.toLocaleString()}</div>
              <div className="kpi-trend positive">+18.2%</div>
            </div>
          </div>

          <div className="kpi-card expense-kpi">
            <div className="kpi-icon">₹</div>
            <div className="kpi-content">
              <div className="kpi-label">Total Expenses</div>
              <div className="kpi-value">{stats.totalExpenses.toLocaleString()}</div>
              <div className="kpi-trend">
                {Math.round((stats.totalExpenses / stats.totalRevenue) * 100)}%
              </div>
            </div>
          </div>

          <div className="kpi-card inventory-kpi">
            <div className="kpi-icon">📦</div>
            <div className="kpi-content">
              <div className="kpi-label">Inventory</div>
              <div className="kpi-value">{stats.totalInventory}</div>
              <div className="kpi-trend warning">Low Stock</div>
            </div>
          </div>

          <div className="kpi-card users-kpi">
            <div className="kpi-icon">👥</div>
            <div className="kpi-content">
              <div className="kpi-label">Active Users</div>
              <div className="kpi-value">{stats.activeUsers}</div>
              <div className="kpi-trend positive">+12%</div>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="charts-grid">
          {/* Revenue Trend */}
          <div className="chart-card revenue-chart-card">
            <div className="chart-header">
              <h3>
                Revenue Trend <span className="live-indicator">●</span>
              </h3>
            </div>

            <div className="line-chart-container">
              <svg viewBox="0 0 100 100" className="live-line-chart">
                <path
                  d={`M 0 100 L 20 95 L 40 85 L 60 ${
                    100 - revenuePercent
                  } L 80 ${95 - revenuePercent * 0.1} L 100 ${
                    100 - revenuePercent * 0.05
                  }`}
                  stroke="#10b981"
                  strokeWidth="4"
                  fill="none"
                />
              </svg>

              <div className="revenue-label">
                <div className="label-value">
                  ₹{Math.round(stats.totalRevenue).toLocaleString()}
                </div>
                <div className="label-text">Current Total</div>
              </div>
            </div>
          </div>

          {/* Expense Pie */}
          <div className="chart-card expense-pie-card">
            <div className="chart-header">
              <h3>Expense Breakdown</h3>
            </div>
            <div className="pie-center">
              ₹{(stats.totalExpenses / 1000).toFixed(1)}K
            </div>
          </div>

          {/* Inventory Gauge */}
          <div className="chart-card inventory-status-card">
            <div className="chart-header">
              <h3>Inventory Status</h3>
            </div>
            <div className="inventory-gauge">
              <div
                className="gauge-fill"
                style={{ height: `${(stats.totalInventory / 500) * 100}%` }}
              />
              <div className="gauge-center">
                <div className="gauge-value">{stats.totalInventory}</div>
                <div className="gauge-label">Items</div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="activity-section">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            {recentActivity.slice(0, 5).map((activity, i) => (
              <div key={i} className="activity-item">
                <span>{activity.action}</span>
                <span className="activity-time">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BusinessPortfolio;
