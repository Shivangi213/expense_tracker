// GenerateReport.js
import React, { useState, useEffect } from "react";
import "./GenerateReport.css";

const GenerateReport = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!token) {
        setError("Not logged in");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/transactions", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (res.ok) {
          const data = await res.json();
          setTransactions(data);
        } else {
          setError("Failed to load data");
        }
      } catch (err) {
        console.error("Fetch error:", err);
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
  const remainingBalance = totalIncome - totalExpenses;

  // Most & least spent category
  const categoryTotals = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  let maxCategory = { category: "None", amount: 0 };
  let minCategory = { category: "None", amount: 0 };

  if (Object.keys(categoryTotals).length > 0) {
    const categories = Object.entries(categoryTotals);
    const max = categories.reduce((a, b) => (a[1] > b[1] ? a : b));
    const min = categories.reduce((a, b) => (a[1] < b[1] ? a : b));
    maxCategory = { category: max[0], amount: max[1] };
    minCategory = { category: min[0], amount: min[1] };
  }

  // Suggestion
  let suggestion = "No data available.";
  if (expenseTransactions.length > 0) {
    if (remainingBalance < totalIncome * 0.2) {
      suggestion = "⚠️ Your spending is high. Try to reduce expenses.";
    } else if (remainingBalance > totalIncome * 0.5) {
      suggestion = "🎉 Great! You're saving more than half your income.";
    } else {
      suggestion = "👍 You’re maintaining a balanced budget.";
    }
  }

  if (loading) return <div className="report-container">Loading report...</div>;
  if (error) return <div className="report-container">Error: {error}</div>;

  return (
    <div className="report-container">
      <h1>📑 Expense Report</h1>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card income">Total Income: ₹{totalIncome.toLocaleString("en-IN")}</div>
        <div className="card expenses">Total Expenses: ₹{totalExpenses.toLocaleString("en-IN")}</div>
        <div className="card balance">Remaining Balance: ₹{remainingBalance.toLocaleString("en-IN")}</div>
      </div>

      {/* Expense Details */}
      <div className="details-box">
        <h2>Expense Analysis</h2>
        {expenseTransactions.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Amount (₹)</th>
                <th>% of Income</th>
              </tr>
            </thead>
            <tbody>
              {expenseTransactions.map((item, i) => (
                <tr key={i}>
                  <td>{item.category}</td>
                  <td>{item.amount.toLocaleString("en-IN")}</td>
                  <td>
                    {totalIncome > 0 ? ((item.amount / totalIncome) * 100).toFixed(1) : 0}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No expenses found. Please add transactions first.</p>
        )}

        <div className="category-highlights">
          <p>
            🟥 <b>Maximum Expense:</b> {maxCategory.category} (₹{maxCategory.amount.toLocaleString("en-IN")})
          </p>
          <p>
            🟩 <b>Minimum Expense:</b> {minCategory.category} (₹{minCategory.amount.toLocaleString("en-IN")})
          </p>
        </div>
      </div>

      {/* Suggestion Box */}
      <div className="suggestion-box">
        <h2>💡 Smart Suggestion</h2>
        <p>{suggestion}</p>
      </div>
    </div>
  );
};

export default GenerateReport;