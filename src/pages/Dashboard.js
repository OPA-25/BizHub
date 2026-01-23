

import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 125642,
    totalExpenses: 82500,
    activeUsers: 247,
    totalInventory: 342
  });
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    loadDashboard();
    const handleStorageChange = () => loadDashboard();
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", loadDashboard);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", loadDashboard);
    };
  }, []);

  const loadDashboard = async () => {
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
      console.error("Dashboard load failed", err);
    }
  };

  /* ===== REAL DATA BINDING ===== */
  const maxRevenue = 200000;
  const revenuePercent = Math.min((stats.totalRevenue / maxRevenue) * 100, 100);
  /* ============================== */

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <h1>BizHub</h1>
          <p>"Central Hub for Business Operations".</p>
          <h1>Analytics Dashboard</h1>

          <p>Real-time business insights <span className="live-indicator">● LIVE</span></p>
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
              <div className="kpi-trend">{Math.round((stats.totalExpenses/stats.totalRevenue)*100)}%</div>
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
          {/* 🔥 ACTIVATED Revenue Trend */}
          <div className="chart-card revenue-chart-card">
            <div className="chart-header">
              <h3>Revenue Trend <span className="live-indicator">●</span></h3>
              <div className="chart-period">
                <span className="period-btn active">This Month</span>
                <span className="period-btn">Last Month</span>
              </div>
            </div>
            <div className="line-chart-container">
              <svg viewBox="0 0 100 100" className="live-line-chart">
                {/* Animated gradient line */}
                <defs>
                  <linearGradient id="revenueGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(16,185,129,0.3)"/>
                    <stop offset="50%" stopColor="var(--success)"/>
                    <stop offset="100%" stopColor="rgba(16,185,129,0.8)"/>
                  </linearGradient>
                  <linearGradient id="fillGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="var(--success)"/>
                    <stop offset="100%" stopColor="transparent"/>
                  </linearGradient>
                </defs>
                
                {/* Dynamic fill based on EXACT revenue */}
                <path 
                  d={`M 0 100 L 20 95 L 40 85 L 60 ${100-revenuePercent} L 80 ${95-revenuePercent*0.1} L 100 ${100-revenuePercent*0.05} L 100 100 Z`} 
                  fill="url(#fillGradient)"
                  className="revenue-fill"
                />
                
                {/* Animated line path */}
                <path 
                  d={`M 0 100 L 20 95 L 40 85 L 60 ${100-revenuePercent} L 80 ${95-revenuePercent*0.1} L 100 ${100-revenuePercent*0.05}`}
                  stroke="url(#revenueGradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  className="animated-line"
                />
                
                {/* Grid lines */}
                <g className="grid-lines">
                  <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
                  <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
                  <line x1="0" y1="75" x2="100" y2="75" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
                  <line x1="0" y1="90" x2="100" y2="90" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                </g>
                
                {/* Dynamic revenue dots */}
                <circle cx="20" cy="95" r="4" fill="white" opacity="0.8" className="revenue-dot"/>
                <circle cx="40" cy="85" r="4" fill="white" opacity="0.8" className="revenue-dot"/>
                <circle cx="60" cy={100-revenuePercent} r="7" fill="var(--success)" stroke="white" strokeWidth="2" className="revenue-dot active"/>
                <circle cx="80" cy={95-revenuePercent*0.1} r="4" fill="white" opacity="0.8" className="revenue-dot"/>
                <circle cx="100" cy={100-revenuePercent*0.05} r="6" fill="white" stroke="var(--success)" strokeWidth="2" className="revenue-dot"/>
              </svg>
              
              {/* Revenue value label */}
              <div className="revenue-label">
                <div className="label-value">₹{Math.round(stats.totalRevenue).toLocaleString()}</div>
                <div className="label-text">Current Total</div>
              </div>
              
              {/* X-axis labels */}
              <div className="chart-x-axis">
                <span>W1</span>
                <span>W2</span>
                <span>W3</span>
                <span>W4</span>
                <span>Today</span>
              </div>
            </div>
          </div>

          {/* Expense Pie */}
          <div className="chart-card expense-pie-card">
            <div className="chart-header">
              <h3>Expense Breakdown</h3>
            </div>
            <div className="pie-chart-container">
              <div className="pie-chart">
                <svg viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="85" fill="none" stroke="#10b981" strokeWidth="20"
                    strokeDasharray="212.06 212.06" strokeDashoffset="63.62" />
                  <circle cx="100" cy="100" r="85" fill="none" stroke="#f59e0b" strokeWidth="20"
                    strokeDasharray="212.06 212.06" strokeDashoffset="127.23" />
                  <circle cx="100" cy="100" r="85" fill="none" stroke="#ef4444" strokeWidth="20"
                    strokeDasharray="212.06 212.06" strokeDashoffset="212.06" />
                </svg>
                <div className="pie-center">
                  <div className="pie-value">
                    ₹{(stats.totalExpenses / 1000).toFixed(1)}K
                  </div>
                  <div className="pie-label">Total</div>
                </div>
              </div>
            </div>
            <div className="pie-legend">
              <div className="legend-item">
                <div className="legend-color success"></div>
                <span>Operations 45%</span>
              </div>
              <div className="legend-item">
                <div className="legend-color warning"></div>
                <span>Marketing 30%</span>
              </div>
              <div className="legend-item">
                <div className="legend-color danger"></div>
                <span>Other 25%</span>
              </div>
            </div>
          </div>

          {/* Inventory Gauge */}
          <div className="chart-card inventory-status-card">
            <div className="chart-header">
              <h3>Inventory Status</h3>
            </div>
            <div className="inventory-gauge">
              <div className="gauge-track">
                <div
                  className="gauge-fill"
                  style={{ height: `${(stats.totalInventory / 500) * 100}%` }}
                ></div>
              </div>
              <div className="gauge-scale">
                <span>0</span>
                <span>250</span>
                <span>500</span>
              </div>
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
                <div className="activity-icon">●</div>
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

export default Dashboard;
