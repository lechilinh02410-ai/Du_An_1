// === models/Product.js ===
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const productSchema = new Schema({
  productName: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 0 },
  image: String,
  categoryId: { type: Schema.Types.ObjectId, ref: 'categories', required: true }
}, { timestamps: true });

module.exports = mongoose.models.Product || mongoose.model('products', productSchema);
