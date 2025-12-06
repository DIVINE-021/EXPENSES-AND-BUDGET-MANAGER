const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Budget = require('../models/Budget');
const { body, validationResult } = require('express-validator');

// Get all budgets for user
router.get('/', auth, async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.userId });
    res.json(budgets);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error fetching budgets' });
  }
});

// Get budget by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }

    if (budget.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(budget);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error fetching budget' });
  }
});

// Create budget
router.post('/', [
  auth,
  body('name').notEmpty(),
  body('amount').isFloat({ gt: 0 }),
  body('category').notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, amount, category, startDate, endDate, description } = req.body;

    const budget = new Budget({
      userId: req.userId,
      name,
      amount,
      category,
      startDate: startDate ? new Date(startDate) : new Date(),
      endDate: endDate ? new Date(endDate) : null,
      description
    });

    await budget.save();

    res.status(201).json({
      message: 'Budget created successfully',
      budget
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error creating budget' });
  }
});

// Update budget
router.put('/:id', auth, async (req, res) => {
  try {
    let budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }

    if (budget.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, amount, spent, category, status, description } = req.body;

    if (name) budget.name = name;
    if (amount) budget.amount = amount;
    if (spent !== undefined) budget.spent = spent;
    if (category) budget.category = category;
    if (status) budget.status = status;
    if (description) budget.description = description;
    budget.updatedAt = new Date();

    await budget.save();

    res.json({
      message: 'Budget updated successfully',
      budget
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error updating budget' });
  }
});

// Delete budget
router.delete('/:id', auth, async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }

    if (budget.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Budget.findByIdAndRemove(req.params.id);

    res.json({ message: 'Budget deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error deleting budget' });
  }
});

module.exports = router;
