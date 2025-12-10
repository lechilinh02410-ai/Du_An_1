const express = require('express');
const router = express.Router();
const InvoiceDetail = require('../models/invoiceDetails');

// Lấy tất cả chi tiết hóa đơn, populate invoice & product
router.get('/', async (req, res) => {
  const details = await InvoiceDetail.find()
    .populate('invoiceId')
    .populate('productId');
  res.json(details);
});

// Lấy chi tiết theo ID
router.get('/:id', async (req, res) => {
  const detail = await InvoiceDetail.findById(req.params.id)
    .populate('invoiceId')
    .populate('productId');
  if (!detail) return res.status(404).json({ message: 'InvoiceDetail not found' });
  res.json(detail);
});

// Tạo chi tiết hóa đơn
router.post('/', async (req, res) => {
  const detail = new InvoiceDetail(req.body);
  await detail.save();
  res.json(detail);
});

// Cập nhật chi tiết hóa đơn
router.put('/:id', async (req, res) => {
  const detail = await InvoiceDetail.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!detail) return res.status(404).json({ message: 'InvoiceDetail not found' });
  res.json(detail);
});

// Xóa chi tiết hóa đơn
router.delete('/:id', async (req, res) => {
  const detail = await InvoiceDetail.findByIdAndDelete(req.params.id);
  if (!detail) return res.status(404).json({ message: 'InvoiceDetail not found' });
  res.json({ message: 'InvoiceDetail deleted' });
});

module.exports = router;
