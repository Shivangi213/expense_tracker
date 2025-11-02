import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./AddExpense.css";

const AddExpense = () => {
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [item, setItem] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("authToken");

  // Fetch user's transactions on mount
  useEffect(() => {
    const fetchTransactions = async () => {
      if (!token) return;
      try {
        const res = await fetch("http://localhost:5000/api/transactions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          const fixedData = data.map(t => ({
            ...t,
            amount: Number(t.amount)
          }));
          setTransactions(fixedData);
        } else {
          setError("Failed to load data");
        }
      } catch (err) {
        setError("Network error");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [token]);

  const incomeTransactions = transactions.filter(t => t.type === "income");
  const expenseTransactions = transactions.filter(t => t.type === "expense");

  const totalIncome = incomeTransactions.reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpenses;

  const handleAddIncome = async (e) => {
    e.preventDefault();
    if (!income) {
      alert("Please enter income amount.");
      return;
    }
    await addTransaction({
      type: "income",
      amount: parseFloat(income),
      description: "Income",
      category: "Income",
      date: new Date().toISOString().split("T")[0],
    });
    setIncome("");
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!expense || !item || !category || !date) {
      alert("Please fill all fields!");
      return;
    }
    await addTransaction({
      type: "expense",
      amount: parseFloat(expense),
      description: item,
      category,
      date,
    });
    setExpense("");
    setItem("");
    setCategory("");
    setDate("");
  };

  const addTransaction = async (transactionData) => {
    try {
      const res = await fetch("http://localhost:5000/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(transactionData),
      });
      if (res.ok) {
        const newTransaction = await res.json();
        const fixedTransaction = {
          ...newTransaction,
          amount: Number(newTransaction.amount)
        };
        setTransactions((prev) => [...prev, fixedTransaction]);
      } else {
        const err = await res.json();
        alert(err.message || "Failed to add transaction");
      }
    } catch (err) {
      alert("Network error. Please try again.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/transactions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setTransactions((prev) => prev.filter(t => t._id !== id));
      } else {
        alert("Failed to delete");
      }
    } catch (err) {
      alert("Network error");
    }
  };

  const handleReset = () => {
    if (window.confirm("⚠️ This will delete ALL your data permanently. Continue?")) {
      localStorage.removeItem("authToken");
      window.location.href = "/login";
    }
  };

  // Expense by category data
  const categoryTotals = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const pieData = Object.keys(categoryTotals).map((key) => ({
    name: key,
    value: categoryTotals[key],
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF"];

  if (loading) return <div className="dashboard-container">Loading...</div>;
  if (error) return <div className="dashboard-container">Error: {error}</div>;

  return (
    <div className="dashboard-container">
      {/* Summary Section */}
      <div className="summary-section">
        <div className="summary-box income-box">
          <h3>💵 Total Income</h3>
          <form onSubmit={handleAddIncome} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="number"
              placeholder="Add income"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              min="0"
              step="any"
            />
            <button type="submit" style={{ padding: '4px 8px' }}>+</button>
          </form>
          <p>₹{totalIncome.toLocaleString("en-IN")}</p>
        </div>

        <div className="summary-box expense-box">
          <h3>💸 Total Expenses</h3>
          <p>₹{totalExpenses.toLocaleString("en-IN")}</p>
        </div>

        <div className="summary-box balance-box">
          <h3>🧾 Balance</h3>
          <p style={{ color: balance >= 0 ? "green" : "red" }}>
            ₹{balance.toLocaleString("en-IN")}
          </p>
        </div>

        {/* New: Income vs Expenses Donut Chart */}
        <div className="chart-box">
          <h4>Income vs Expenses</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Income', value: totalIncome },
                  { name: 'Expenses', value: totalExpenses }
                ]}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                <Cell fill="#4CAF50" /> {/* Green for income */}
                <Cell fill="#f44336" /> {/* Red for expenses */}
              </Pie>
              <Tooltip formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, ""]} />
            </PieChart>
          </ResponsiveContainer>
          <p style={{ textAlign: 'center', marginTop: '8px', fontWeight: 'bold', color: balance >= 0 ? 'green' : 'red' }}>
            Net Balance: ₹{balance.toLocaleString("en-IN")}
          </p>
        </div>

       
        
      </div>

      {/* Bottom Section */}
      <div className="bottom-section">
        {/* Expense History */}
        <div className="expense-history">
          <h2>📜 Transaction History</h2>
          {transactions.length === 0 ? (
            <p>No transactions yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {[...transactions].reverse().map((t) => (
                  <tr key={t._id}>
                    <td>{t.description}</td>
                    <td>{t.category}</td>
                    <td className="amount">₹{t.amount.toLocaleString("en-IN")}</td>
                    <td>{new Date(t.date).toLocaleDateString()}</td>
                    <td>
                      <span style={{ color: t.type === "income" ? "green" : "red" }}>
                        {t.type}
                      </span>
                    </td>
                    <td>
                      <button onClick={() => handleDelete(t._id)}>❌</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Add Expense Form */}
        <div className="add-expense">
          <h2>➕ Add Expense</h2>
          <form onSubmit={handleAddExpense}>
            <input
              type="text"
              placeholder="Item name"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Amount"
              value={expense}
              onChange={(e) => setExpense(e.target.value)}
              min="0"
              step="any"
              required
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Bills">Bills</option>
              <option value="Shopping">Shopping</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <button type="submit">Add Expense</button>
          </form>

          <button className="reset-btn" onClick={handleReset}>
            Logout & Clear Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddExpense;