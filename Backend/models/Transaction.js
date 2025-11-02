// models/Transaction.js
const mongoose = require('mongoose');
const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0.01
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  // 👇 Soft delete field
  deletedAt: {
    type: Date,
    default: null
  }
}, { timestamps: true });

// Optional: Add a virtual or method to check if deleted
transactionSchema.virtual('isDeleted').get(function() {
  return this.deletedAt !== null;
});

module.exports = mongoose.model('Transaction', transactionSchema);