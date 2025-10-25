// routes/transactions.js
const express = require('express');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all user transactions
router.get('/', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch transactions.' });
  }
});

// Add new transaction (income or expense)
router.post('/', auth, async (req, res) => {
  const { type, amount, description, category } = req.body;
  if (!type || !amount || !description || !category) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  try {
    const transaction = new Transaction({
      userId: req.user.id,
      type,
      amount,
      description,
      category
    });
    await transaction.save();
    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ message: 'Failed to add transaction.' });
  }
});

// Delete transaction
router.delete('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found.' });
    res.json({ message: 'Deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete.' });
  }
});

module.exports = router;