const express = require('express');
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/orders
router.get('/', protect, async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { user: req.user._id };
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/orders
router.post('/', protect, async (req, res) => {
  try {
    const { items, orderType, phone, deliveryAddress, tableNumber, notes } = req.body;
    if (!items || !items.length) {
      return res.status(400).json({ message: 'Order must contain at least one item' });
    }
    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({
      user: req.user._id,
      customerName: req.user.name,
      phone: phone || '',
      items,
      totalAmount,
      orderType: orderType || 'Takeaway',
      deliveryAddress: deliveryAddress || '',
      tableNumber: tableNumber || (orderType === 'Delivery' ? 'Delivery' : 'Takeaway / Pickup'),
      notes: notes || ''
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PATCH /api/orders/:id (Admin)
router.patch('/:id', protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/orders/:id (Admin: hides from Admin Kitchen Orders while keeping User order history & revenue)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { hiddenFromAdmin: true },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order removed from admin queue' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
