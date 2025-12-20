// routes/admin.js
const express = require('express');
const User = require('../models/User');
const Expense = require('../models/Expense');
const Transaction = require('../models/Transaction');
const router = express.Router();

// GET dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalExpenses = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const currentMonthStart = new Date();
    currentMonthStart.setDate(1);
    currentMonthStart.setHours(0, 0, 0, 0);

    const nextMonthStart = new Date(currentMonthStart);
    nextMonthStart.setMonth(nextMonthStart.getMonth() + 1);

    const monthlyExpenses = await Expense.aggregate([
      {
        $match: {
          date: { $gte: currentMonthStart, $lt: nextMonthStart }
        }
      },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const monthlyTotal = monthlyExpenses[0]?.total || 0;
    const overallTotal = totalExpenses[0]?.total || 0;

    // Assume monthly budget is ₹3,00,000 (you can make this dynamic)
    const MONTHLY_BUDGET = 300000;
    const budgetUsedPercent = overallTotal > 0 
      ? Math.round((monthlyTotal / MONTHLY_BUDGET) * 100)
      : 0;

    res.json({
      totalUsers,
      totalExpenses: overallTotal,
      monthlyBudgetUsedPercent: Math.min(budgetUsedPercent, 100) // cap at 100%
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch dashboard stats' });
  }
});

// --- Expense CRUD ---

// GET all expenses
router.get('/expenses', async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching expenses' });
  }
});

// POST new expense
router.post('/expenses', async (req, res) => {
  try {
    const { description, amount, category } = req.body;
    if (!description || !amount || !category) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    const expense = new Expense({ description, amount, category });
    await expense.save();
    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ message: 'Error adding expense' });
  }
});

// PUT update expense
router.put('/expenses/:id', async (req, res) => {
  try {
    const { description, amount, category } = req.body;
    const updated = await Expense.findByIdAndUpdate(
      req.params.id,
      { description, amount, category, updatedAt: Date.now() },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Expense not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Error updating expense' });
  }
});

// DELETE expense
router.delete('/expenses/:id', async (req, res) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting expense' });
  }
});



// UPDATE user (admin)
router.put('/users/:id', async (req, res) => {
  try {
    const { username, email, role } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, role },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update user' });
  }
});


// DELETE user (admin)
router.delete('/users/:id', async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findByIdAndDelete(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete user's transactions
    await Transaction.deleteMany({ userId });

    res.json({ message: 'User and related data deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete user' });
  }
});

router.get('/users-with-expenses', async (req, res) => {
  try {
    const users = await User.find().select('username email role');

    const result = await Promise.all(
      users.map(async (user) => {
        const transactions = await Transaction.find({
          userId: user._id,
          deletedAt: null
        });

        // ✅ IMPORTANT: income & expense calculate
        const totalIncome = transactions
          .filter(t => t.type?.toLowerCase() === 'income')
          .reduce((sum, t) => sum + Number(t.amount), 0);

        const totalExpense = transactions
          .filter(t => t.type?.toLowerCase() === 'expense')
          .reduce((sum, t) => sum + Number(t.amount), 0);

        const remainingBalance =
          totalIncome > 0 ? totalIncome - totalExpense : 0;

        return {
          _id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
          totalIncome,        // ✅ MUST
          totalExpense,       // ✅ MUST
          balance: remainingBalance,
          expenses: transactions.filter(
            t => t.type?.toLowerCase() === 'expense'
          )
        };
      })
    );

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch users with balance' });
  }
});


module.exports = router;