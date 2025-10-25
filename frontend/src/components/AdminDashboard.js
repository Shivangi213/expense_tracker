// AdminDashboard.js (updated)
import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalExpenses: 0,
    monthlyBudgetUsedPercent: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/admin/stats');
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats');
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Welcome, Admin 👩‍💼</h1>
      <div className="stats">
        <div className="card">
          <h2>Total Users:</h2>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="card">
          <h2>Total Expenses:</h2>
          <p>₹{stats.totalExpenses.toLocaleString('en-IN')}</p>
        </div>
        <div className="card">
          <h2>Monthly Budget Used:</h2>
          <p>{stats.monthlyBudgetUsedPercent}%</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;