const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true, default: '' },
    category: {
      type: String,
      enum: ['Mezze & Kebabs', 'Dum Biryani & Mains', 'Tandoor & Tagine', 'Shahi Desserts', 'Kahwa & Sharbat'],
      required: true
    },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    dietary: [{ type: String }],
    available: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    imageUrl: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('MenuItem', menuItemSchema);
