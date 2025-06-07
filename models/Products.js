const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  categories: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  size: [{
    id: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    quantityType: { type: String, required: true },
    stock: { type: Number, required: true }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Products', productSchema);
