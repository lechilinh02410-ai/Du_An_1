const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoices');

// Lấy tất cả hóa đơn, populate customer & staff
router.get('/', async (req, res) => {
  const invoices = await Invoice.find()
    .populate('customerId', 'username fullName')
    .populate('staffId', 'username fullName');
  res.json(invoices);
});

// Lấy chi tiết hóa đơn
router.get('/:id', async (req, res) => {
  const invoice = await Invoice.findById(req.params.id)
    .populate('customerId', 'username fullName')
    .populate('staffId', 'username fullName');
  if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
  res.json(invoice);
});

// Tạo hóa đơn
router.post('/', async (req, res) => {
  const invoice = new Invoice(req.body);
  await invoice.save();
  res.json(invoice);
});

// Cập nhật hóa đơn
router.put('/:id', async (req, res) => {
  const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
  res.json(invoice);
});

// Xóa hóa đơn
router.delete('/:id', async (req, res) => {
  const invoice = await Invoice.findByIdAndDelete(req.params.id);
  if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
  res.json({ message: 'Invoice deleted' });
});

module.exports = router;
