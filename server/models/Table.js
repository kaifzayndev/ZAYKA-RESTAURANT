const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema(
  {
    number: { type: String, required: true, unique: true, trim: true },
    zone: {
      type: String,
      enum: ['Diwan Courtyard', 'Majlis Lounge', 'Shahi Terrace', 'Dastarkhwan Private'],
      required: true
    },
    capacity: { type: Number, required: true, min: 1 },
    status: {
      type: String,
      enum: ['available', 'reserved', 'occupied'],
      default: 'available'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Table', tableSchema);
