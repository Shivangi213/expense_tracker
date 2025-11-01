// models/Expense.js
const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  description: { type: String, required: true },
  amount: { type: Number, required: true }, // in INR
  date: { type: Date, default: Date.now },
  category: { type: String, required: true } // e.g., 'Salaries', 'Supplies'
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);

