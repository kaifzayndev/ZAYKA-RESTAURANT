const express = require('express');
const Table = require('../models/Table');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/tables
router.get('/', async (req, res) => {
  try {
    const tables = await Table.find().sort({ zone: 1, number: 1 });
    res.json(tables);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/tables (Admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const table = await Table.create(req.body);
    res.status(201).json(table);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH /api/tables/:id (Admin)
router.patch('/:id', protect, adminOnly, async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!table) return res.status(404).json({ message: 'Table not found' });
    res.json(table);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/tables/:id (Admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);
    if (!table) return res.status(404).json({ message: 'Table not found' });
    res.json({ message: 'Table removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
