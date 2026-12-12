const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    customerName: { type: String, required: true },
    phone: { type: String, default: '' },
    items: [
      {
        menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1 }
      }
    ],
    totalAmount: { type: Number, required: true, min: 0 },
    orderType: {
      type: String,
      enum: ['Delivery', 'Takeaway', 'Dine-In'],
      default: 'Takeaway'
    },
    deliveryAddress: { type: String, default: '' },
    tableNumber: { type: String, default: 'Takeaway / Pre-order' },
    notes: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'preparing', 'served', 'delivered', 'done', 'cancelled'],
      default: 'pending'
    },
    hiddenFromAdmin: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
