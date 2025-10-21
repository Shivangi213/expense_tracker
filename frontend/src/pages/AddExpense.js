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


import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./AddExpense.css"; // 👈 add this CSS file

const AddExpense = () => {
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [item, setItem] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expensesList, setExpensesList] = useState([]);

  useEffect(() => {
    const savedIncome = localStorage.getItem("income");
    const savedExpenses = localStorage.getItem("expenses");
    if (savedIncome) setIncome(savedIncome);
    if (savedExpenses) setExpensesList(JSON.parse(savedExpenses));
  }, []);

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

  // Pie Chart Data
  const categoryTotals = expensesList.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.expense;
    return acc;
  }, {});

  const pieData = Object.keys(categoryTotals).map((key) => ({
    name: key,
    value: categoryTotals[key],
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AF19FF"];

  return (
    <div className="dashboard-container">
      {/* Summary Section */}
      <div className="summary-section">
        <div className="summary-box income-box">
          <h3>💵 Total Income</h3>
          <input
            type="number"
            placeholder="Enter income"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />
        </div>

        <div className="summary-box expense-box">
          <h3>💸 Total Expenses</h3>
          <p>₹{totalExpenses}</p>
        </div>

        <div className="summary-box balance-box">
          <h3>🧾 Balance</h3>
          <p>₹{balance}</p>
        </div>

        <div className="chart-box">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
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
      </div>

      {/* Bottom Section */}
      <div className="bottom-section">
        {/* Expense History */}
        <div className="expense-history">
          <h2>📜 Expense History</h2>
          {expensesList.length === 0 ? (
            <p>No expenses yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {expensesList.map((exp) => (
                  <tr key={exp.id}>
                    <td>{exp.item}</td>
                    <td>{exp.category}</td>
                    <td className="amount">₹{exp.expense}</td>
                    <td>{exp.date}</td>
                    <td>
                      <button onClick={() => handleDelete(exp.id)}>❌</button>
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
            />
            <input
              type="number"
              placeholder="Amount"
              value={expense}
              onChange={(e) => setExpense(e.target.value)}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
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
            />
            <button type="submit">Add</button>
          </form>

          <button className="reset-btn" onClick={handleReset}>
            Reset All Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddExpense;

