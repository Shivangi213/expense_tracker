/*import React, { useState, useEffect } from "react";
import "./AddExpense.css"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const AddExpense = () => {
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [item, setItem] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expensesList, setExpensesList] = useState([]);

  // Load data from localStorage
  useEffect(() => {
    const savedIncome = localStorage.getItem("income");
    const savedExpenses = localStorage.getItem("expenses");

    if (savedIncome) setIncome(savedIncome);
    if (savedExpenses) setExpensesList(JSON.parse(savedExpenses));
  }, []);

  // Save data to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("income", income);
    localStorage.setItem("expenses", JSON.stringify(expensesList));
  }, [income, expensesList]);

  const handleAddExpense = (e) => {
    e.preventDefault();

    if (!expense || !item || !category || !date) {
      alert("Please fill all fields!");
      return;
    }

    const newExpense = {
      id: Date.now(),
      item,
      category,
      expense: parseFloat(expense),
      date,
    };

    setExpensesList([...expensesList, newExpense]);
    setExpense("");
    setItem("");
    setCategory("");
    setDate("");
  };

  const totalExpenses = expensesList.reduce(
    (total, exp) => total + exp.expense,
    0
  );
  const balance = income ? income - totalExpenses : 0;

  const handleDelete = (id) => {
    const updated = expensesList.filter((exp) => exp.id !== id);
    setExpensesList(updated);
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear all data?")) {
      setIncome("");
      setExpensesList([]);
      localStorage.clear();
    }
  };

  // 🎨 Pie Chart Data (group by category)
  const categoryData = expensesList.reduce((acc, exp) => {
    const found = acc.find((c) => c.name === exp.category);
    if (found) {
      found.value += exp.expense;
    } else {
      acc.push({ name: exp.category, value: exp.expense });
    }
    return acc;
  }, []);

  const COLORS = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#C77DFF", "#FF8C00"];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        💰 Expense Tracker Dashboard
      </h1>

      {/* Income Section */
      /*<div className="bg-white p-6 rounded-2xl shadow mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          Total Income
        </h2>
        <input
          type="number"
          placeholder="Enter your total income"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Add Expense Form */
      /*<form
        onSubmit={handleAddExpense}
        className="bg-white p-6 rounded-2xl shadow mb-8"
      >
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Add New Expense
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Expense item"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            placeholder="Amount"
            value={expense}
            onChange={(e) => setExpense(e.target.value)}
            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Category</option>
            <option value="Food">🍕 Food</option>
            <option value="Travel">✈️ Travel</option>
            <option value="Bills">📄 Bills</option>
            <option value="Shopping">🛍️ Shopping</option>
            <option value="Health">💊 Health</option>
            <option value="Other">🔹 Other</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Expense
        </button>
      </form>

      {/* Summary Section */
      /*<div className="bg-white p-6 rounded-2xl shadow mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Summary</h2>
        <p className="text-gray-600">💵 Total Income: ₹{income || 0}</p>
        <p className="text-gray-600">💸 Total Expenses: ₹{totalExpenses}</p>
        <p className="text-gray-800 font-bold">
          🧾 Remaining Balance: ₹{balance}
        </p>

        <button
          onClick={handleReset}
          className="mt-4 bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Reset All Data
        </button>
      </div>

      {/* 📊 Pie Chart */
      /*{categoryData.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Expense Breakdown by Category
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Expense Table */
     /* <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Expense History
        </h2>
        {expensesList.length === 0 ? (
          <p className="text-gray-500">No expenses added yet.</p>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="py-2">Item</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {expensesList.map((exp) => (
                <tr key={exp.id} className="border-b hover:bg-gray-50">
                  <td>{exp.item}</td>
                  <td>{exp.category}</td>
                  <td className="text-red-500">₹{exp.expense}</td>
                  <td>{exp.date}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(exp.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AddExpense;*/

// AddExpense.js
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
          setTransactions(data);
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

  // Separate income and expenses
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
        setTransactions((prev) => [...prev, newTransaction]);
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
      // Optional: call a backend reset endpoint, or just clear frontend state
      // For now, we'll just reload after logout
      localStorage.removeItem("authToken");
      window.location.href = "/login";
    }
  };

  // Pie chart data (expenses only)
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

        <div className="chart-box">
          <h4>Expense by Category</h4>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`₹${value.toLocaleString("en-IN")}`, ""]}/>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>No expense data</p>
          )}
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