const express = require('express');
const Reservation = require('../models/Reservation');
const Table = require('../models/Table');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/reservations (Admin sees all; User sees own)
router.get('/', protect, async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { user: req.user._id };
    const reservations = await Reservation.find(query).sort({ date: 1, createdAt: -1 });
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/reservations
router.post('/', protect, async (req, res) => {
  try {
    if (req.body.tableNumber) {
      const selectedTable = await Table.findOne({ number: req.body.tableNumber.trim() });
      if (!selectedTable) {
        return res.status(404).json({ message: 'Selected table not found' });
      }
      if (selectedTable.status !== 'available') {
        return res.status(409).json({
          message: 'Table ' + selectedTable.number + ' is already ' + selectedTable.status + '. Please choose another table.'
        });
      }
      selectedTable.status = 'reserved';
      await selectedTable.save();
    }

    const reservation = await Reservation.create({
      ...req.body,
      user: req.user._id,
      guestName: req.body.guestName || req.user.name,
      guestEmail: req.body.guestEmail || req.user.email
    });
    res.status(201).json(reservation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH /api/reservations/:id (Admin updates status/table; User can cancel own)
router.patch('/:id', protect, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });

    const isOwner = reservation.user.toString() === req.user._id.toString();
    if (req.user.role !== 'admin' && !isOwner) {
      return res.status(403).json({ message: 'Not authorized to update this reservation' });
    }

    if (req.user.role !== 'admin' && req.body.status && req.body.status !== 'cancelled') {
      return res.status(403).json({ message: 'Only admin can set this status' });
    }

    Object.assign(reservation, req.body);
    await reservation.save();

    if (reservation.tableNumber) {
      var tableStatus = null;
      if (reservation.status === 'confirmed') tableStatus = 'reserved';
      else if (reservation.status === 'seated') tableStatus = 'occupied';
      else if (reservation.status === 'completed' || reservation.status === 'cancelled') tableStatus = 'available';

      if (tableStatus) {
        await Table.findOneAndUpdate(
          { number: reservation.tableNumber.trim() },
          { status: tableStatus }
        );
      }
    }

    res.json(reservation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/reservations/:id (Admin: hides from Admin queue & frees table while keeping User history)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { hiddenFromAdmin: true },
      { new: true }
    );
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });

    if (
      reservation.tableNumber &&
      reservation.status !== 'completed' &&
      reservation.status !== 'cancelled'
    ) {
      await Table.findOneAndUpdate(
        { number: reservation.tableNumber.trim() },
        { status: 'available' }
      );
    }

    res.json({ message: 'Reservation cleared from admin list' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
