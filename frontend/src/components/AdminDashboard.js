

import React, { useState, useEffect, useMemo } from "react";
import "./AdminDashboard.css";

// 📊 Chart imports
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalExpenses: 0,
    monthlyBudgetUsedPercent: 0
  });

  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editForm, setEditForm] = useState({
    username: "",
    email: "",
    role: "user"
  });

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchStats();
    fetchUsers();
  }, []);

  const fetchStats = async () => {
    const res = await fetch("http://localhost:5000/api/admin/stats");
    setStats(await res.json());
  };

  const fetchUsers = async () => {
    const res = await fetch(
      "http://localhost:5000/api/admin/users-with-expenses"
    );
    setUsers(await res.json());
  };

  /* ================= SAFE USERS + BALANCE ================= */
  const safeUsers = useMemo(() => {
    return users.map((u) => {
      const totalIncome = Number(u.totalIncome ?? 0);
      const totalExpense = Number(u.totalExpense ?? 0);

      return {
        ...u,
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense,
        expenses: Array.isArray(u.expenses) ? u.expenses : []
      };
    });
  }, [users]);

  /* ================= GRAND TOTAL ================= */
  const grandTotalExpense = useMemo(
    () => safeUsers.reduce((sum, u) => sum + u.totalExpense, 0),
    [safeUsers]
  );

  const pieOptions = {
  responsive: true,
  maintainAspectRatio: false, // 🔑 graph ko container ke andar fit karega
  plugins: {
    legend: {
      position: "bottom"
    }
  }
};


  /* ================= CATEGORY GRAPH ================= */
  const categoryExpenseData = useMemo(() => {
    const map = {};

    safeUsers.forEach((user) => {
      user.expenses.forEach((exp) => {
        map[exp.category] = (map[exp.category] || 0) + Number(exp.amount);
      });
    });

    return {
      labels: Object.keys(map),
      datasets: [
        {
          data: Object.values(map),
          backgroundColor: [
            "#0984e3",
            "#00b894",
            "#d63031",
            "#fdcb6e",
            "#6c5ce7",
            "#e84393"
          ]
        }
      ]
    };
  }, [safeUsers]);

  /* ================= EDIT USER ================= */
  const startEdit = (user) => {
    setEditingUserId(user._id);
    setEditForm({
      username: user.username,
      email: user.email,
      role: user.role || "user"
    });
  };

  const saveEdit = async (id) => {
    await fetch(`http://localhost:5000/api/admin/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm)
    });
    setEditingUserId(null);
    fetchUsers();
  };

  const cancelEdit = () => setEditingUserId(null);

  /* ================= DELETE USER ================= */
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    await fetch(`http://localhost:5000/api/admin/users/${id}`, {
      method: "DELETE"
    });

    fetchUsers();
    fetchStats();
  };

  /* ================= UI ================= */
  return (
    <div className="admin-dashboard">
      <h1>Welcome, Admin 👩‍💼</h1>

      {/* ===== TOP STATS ===== */}
      <div className="stats">
        <div className="card">
          <h2>Total Users</h2>
          <p>{stats.totalUsers}</p>
        </div>

        <div className="card">
          <h2>Total Expenses</h2>
          <p>₹{grandTotalExpense.toLocaleString("en-IN")}</p>
        </div>

        <div className="card">
          <h2>Monthly Budget Used</h2>
          <p>{stats.monthlyBudgetUsedPercent}%</p>
        </div>
      </div>

      {/* ===== CATEGORY GRAPH ===== */}
      <h2 className="section-title">Category-wise Expenses</h2>
      <div className="chart-wrapper">
        {categoryExpenseData.labels.length === 0 ? (
          <p className="no-expense">No expense data</p>
        ) : (
          <Pie data={categoryExpenseData} options={pieOptions} />

        )}
      </div>

      {/* ===== USERS ===== */}
      <h2 className="section-title">User-wise Expenses</h2>

      <div className="user-expenses">
        {safeUsers.map((user) => (
          <div key={user._id} className="user-card">
            {editingUserId === user._id ? (
              <>
                <input
                  value={editForm.username}
                  onChange={(e) =>
                    setEditForm({ ...editForm, username: e.target.value })
                  }
                />
                <input
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({ ...editForm, email: e.target.value })
                  }
                />
                <select
                  value={editForm.role}
                  onChange={(e) =>
                    setEditForm({ ...editForm, role: e.target.value })
                  }
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>

                <button onClick={() => saveEdit(user._id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <h3>{user.username}</h3>

                <div className="badges">
                  <span className="badge expense">
                    Expense: ₹{user.totalExpense.toLocaleString("en-IN")}
                  </span>

                  <span
                    className={`badge balance ${
                      user.balance >= 0 ? "positive" : "negative"
                    }`}
                  >
                    Balance: ₹{user.balance.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="actions">
                  <button onClick={() => startEdit(user)}>✏️</button>
                  <button onClick={() => deleteUser(user._id)}>🗑️</button>
                </div>

                {/* ===== USER EXPENSE LIST ===== */}
                {user.expenses.length === 0 ? (
                  <p className="no-expense">No expenses</p>
                ) : (
                  <ul>
                    {user.expenses.map((exp) => (
                      <li key={exp._id}>
                        <div className="exp-left">
                          <span>{exp.description}</span>
                          <small>{exp.category}</small>
                        </div>
                        <strong>₹{exp.amount}</strong>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
