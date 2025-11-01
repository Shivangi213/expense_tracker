/*import React, { useState, useEffect } from "react";
import "./GenerateReport.css";

const GenerateReport = () => {
  
  const [income, setIncome] = useState(10000);
  const [expenses, setExpenses] = useState([
    { category: "Food", amount: 1200 },
    { category: "Travel", amount: 2500 },
    { category: "Shopping", amount: 1800 },
    { category: "Bills", amount: 1500 },
    { category: "Entertainment", amount: 800 },
  ]);









  const [report, setReport] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    remainingBalance: 0,
    maxCategory: {},
    minCategory: {},
    suggestions: "",
  });

  useEffect(() => {
    generateReport();
  }, [income, expenses]);

  const generateReport = () => {
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const remainingBalance = income - totalExpenses;

    const maxCategory = expenses.reduce((prev, curr) =>
      prev.amount > curr.amount ? prev : curr
    );
    const minCategory = expenses.reduce((prev, curr) =>
      prev.amount < curr.amount ? prev : curr
    );

    let suggestion = "";
    if (remainingBalance < income * 0.2) {
      suggestion = "⚠️ Your spending is high. Try to reduce expenses.";
    } else if (remainingBalance > income * 0.5) {
      suggestion = "🎉 Great! You're saving more than half your income.";
    } else {
      suggestion = "👍 You’re maintaining a balanced budget.";
    }

    setReport({
      totalIncome: income,
      totalExpenses,
      remainingBalance,
      maxCategory,
      minCategory,
      suggestions: suggestion,
    });
  };

  return (
    <div className="report-container">
      <h1>📑 Expense Report</h1>

      <div className="summary-cards">
        <div className="card income">Total Income: ₹{report.totalIncome}</div>
        <div className="card expenses">Total Expenses: ₹{report.totalExpenses}</div>
        <div className="card balance">Remaining Balance: ₹{report.remainingBalance}</div>
      </div>

      <div className="details-box">
        <h2>Expense Analysis</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Amount (₹)</th>
              <th>% of Income</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((item, i) => (
              <tr key={i}>
                <td>{item.category}</td>
                <td>{item.amount}</td>
                <td>{((item.amount / income) * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="category-highlights">
          <p>
            🟥 <b>Maximum Expense:</b> {report.maxCategory.category} (₹
            {report.maxCategory.amount})
          </p>
          <p>
            🟩 <b>Minimum Expense:</b> {report.minCategory.category} (₹
            {report.minCategory.amount})
          </p>
        </div>
      </div>

      <div className="suggestion-box">
        <h2>💡 Smart Suggestion</h2>
        <p>{report.suggestions}</p>
      </div>
    </div>
  );
};

export default GenerateReport;*/

import React, { useState, useEffect } from "react";
import "./GenerateReport.css";

const GenerateReport = () => {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [report, setReport] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    remainingBalance: 0,
    maxCategory: {},
    minCategory: {},
    suggestions: "",
  });

  // ✅ Load dynamic data (API or localStorage)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Try fetching from backend API
        const res = await fetch("http://localhost:5000/models/Expense.js");
        if (res.ok) {
          const data = await res.json();
          setExpenses(data);
        } else {
          // Fallback to localStorage
          const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
          setExpenses(storedExpenses);
        }

        // Load income (from DB or localStorage)
        const storedIncome = JSON.parse(localStorage.getItem("totalIncome")) || 0;
        setIncome(storedIncome);
      } catch (err) {
        console.error("Error loading data:", err);
        const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
        const storedIncome = JSON.parse(localStorage.getItem("totalIncome")) || 0;
        setExpenses(storedExpenses);
        setIncome(storedIncome);
      }
    };

    fetchData();
  }, []);

  // ✅ Generate report when data changes
  useEffect(() => {
    if (expenses.length > 0 || income > 0) generateReport();
  }, [income, expenses]);

  const generateReport = () => {
    const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const remainingBalance = income - totalExpenses;

    const maxCategory = expenses.reduce((prev, curr) =>
      prev.amount > curr.amount ? prev : curr
    , { category: "N/A", amount: 0 });

    const minCategory = expenses.reduce((prev, curr) =>
      prev.amount < curr.amount ? prev : curr
    , { category: "N/A", amount: 0 });

    let suggestion = "";
    if (remainingBalance < income * 0.2) {
      suggestion = "⚠️ Your spending is high. Try to reduce expenses.";
    } else if (remainingBalance > income * 0.5) {
      suggestion = "🎉 Great! You're saving more than half your income.";
    } else {
      suggestion = "👍 You’re maintaining a balanced budget.";
    }

    setReport({
      totalIncome: income,
      totalExpenses,
      remainingBalance,
      maxCategory,
      minCategory,
      suggestions: suggestion,
    });
  };

  return (
    <div className="report-container">
      <h1>📑 Expense Report</h1>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card income">Total Income: ₹{report.totalIncome}</div>
        <div className="card expenses">Total Expenses: ₹{report.totalExpenses}</div>
        <div className="card balance">Remaining Balance: ₹{report.remainingBalance}</div>
      </div>

      {/* Expense Details */}
      <div className="details-box">
        <h2>Expense Analysis</h2>
        {expenses.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Amount (₹)</th>
                <th>% of Income</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((item, i) => (
                <tr key={i}>
                  <td>{item.category}</td>
                  <td>{item.amount}</td>
                  <td>
                    {income > 0 ? ((item.amount / income) * 100).toFixed(1) : 0}%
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
            🟥 <b>Maximum Expense:</b> {report.maxCategory.category} (₹
            {report.maxCategory.amount})
          </p>
          <p>
            🟩 <b>Minimum Expense:</b> {report.minCategory.category} (₹
            {report.minCategory.amount})
          </p>
        </div>
      </div>

      {/* Suggestion Box */}
      <div className="suggestion-box">
        <h2>💡 Smart Suggestion</h2>
        <p>{report.suggestions}</p>
      </div>
    </div>
  );
};

export default GenerateReport;




