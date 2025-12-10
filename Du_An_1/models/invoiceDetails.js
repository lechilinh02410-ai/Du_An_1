// === models/InvoiceDetail.js ===
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const invoiceDetailSchema = new Schema({
  invoiceId: { type: Schema.Types.ObjectId, ref: 'invoices', required: true },
  productId: { type: Schema.Types.ObjectId, ref: 'products', required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  amount: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.models.InvoiceDetail || mongoose.model('invoiceDetails', invoiceDetailSchema);
