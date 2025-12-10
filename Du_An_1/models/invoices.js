// === models/Invoice.js ===
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const invoiceSchema = new Schema({
  customerId: { type: Schema.Types.ObjectId, ref: 'users', required: true },
  staffId: { type: Schema.Types.ObjectId, ref: 'users', required: true },
  total: { type: Number, required: true }
}, { timestamps: true }); // Tự động tạo createdAt & updatedAt

module.exports = mongoose.models.Invoice || mongoose.model('invoices', invoiceSchema);
