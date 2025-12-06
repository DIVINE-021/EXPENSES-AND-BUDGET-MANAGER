const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const { body, validationResult } = require('express-validator');

// Get all transactions for user
router.get('/', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId })
      .sort({ date: -1 });
    
    res.json(transactions);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error fetching transactions' });
  }
});

// Get transaction by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(transaction);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error fetching transaction' });
  }
});

// Create transaction
router.post('/', [
  auth,
  body('type').isIn(['DEPOSIT', 'EXPENSE']),
  body('amount').isFloat({ gt: 0 }),
  body('reason').notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { type, amount, reason, date, category, description } = req.body;

    const transaction = new Transaction({
      userId: req.userId,
      type,
      amount: type === 'EXPENSE' ? -amount : amount,
      reason,
      date: date ? new Date(date) : new Date(),
      category: category || 'Other',
      description
    });

    await transaction.save();

    res.status(201).json({
      message: 'Transaction created successfully',
      transaction
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error creating transaction' });
  }
});

// Update transaction
router.put('/:id', [
  auth,
  body('amount').isFloat({ gt: 0 }).optional()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    let transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { type, amount, reason, date, category, description } = req.body;

    if (type) transaction.type = type;
    if (amount) transaction.amount = type === 'EXPENSE' ? -amount : amount;
    if (reason) transaction.reason = reason;
    if (date) transaction.date = new Date(date);
    if (category) transaction.category = category;
    if (description) transaction.description = description;
    transaction.updatedAt = new Date();

    await transaction.save();

    res.json({
      message: 'Transaction updated successfully',
      transaction
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error updating transaction' });
  }
});

// Delete transaction
router.delete('/:id', auth, async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Transaction.findByIdAndRemove(req.params.id);

    res.json({ message: 'Transaction deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error deleting transaction' });
  }
});

// Get summary
router.get('/summary/stats', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.userId });

    const totalDeposit = transactions
      .filter(t => t.type === 'DEPOSIT')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    res.json({
      totalDeposit,
      totalExpense,
      balance: totalDeposit - totalExpense,
      transactionCount: transactions.length
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error fetching summary' });
  }
});

module.exports = router;
