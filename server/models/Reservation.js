const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    guestName: { type: String, required: true, trim: true },
    guestEmail: { type: String, required: true, trim: true },
    phone: { type: String, trim: true, default: '' },
    date: { type: String, required: true },
    timeSlot: { type: String, required: true },
    partySize: { type: Number, required: true, min: 1, max: 20 },
    zone: {
      type: String,
      enum: ['Diwan Courtyard', 'Majlis Lounge', 'Shahi Terrace', 'Dastarkhwan Private'],
      default: 'Diwan Courtyard'
    },
    tableNumber: { type: String, default: '' },
    specialRequests: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'seated', 'completed', 'cancelled'],
      default: 'pending'
    },
    hiddenFromAdmin: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reservation', reservationSchema);
