// routes/transactions.js
const express = require('express');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all user transactions (excluding soft-deleted ones)
router.get('/', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user.id,
      deletedAt: null  // ✅ Only show non-deleted
    }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch transactions.' });
  }
});

// Add new transaction (income or expense)
// Add new transaction (income or expense)
router.post('/', auth, async (req, res) => {
  const { type, amount, description, category, date } = req.body; // ✅ 'date' add kiya

  if (!type || !amount || !description || !category) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  // Handle custom date if provided
  let transactionDate = Date.now(); // default: current timestamp
  if (date) {
    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: 'Invalid date format.' });
    }
    transactionDate = parsedDate;
  }

  try {
    const transaction = new Transaction({
      userId: req.user.id,
      type,
      amount,
      description,
      category,
      date: transactionDate // ✅ custom date use karo
    });
    await transaction.save();
    res.status(201).json(transaction);
  } catch (err) {
    console.error(err); // helpful for debugging
    res.status(500).json({ message: 'Failed to add transaction.' });
  }
});

// Delete transaction (soft delete)
router.delete('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found.' });
    }

    // Instead of delete, mark as deleted
    transaction.deletedAt = new Date();
    await transaction.save();

    res.json({ message: 'Transaction hidden successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to hide transaction.' });
  }
});
module.exports = router;