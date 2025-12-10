const express = require('express');
const router = express.Router();
const InvoiceDetail = require('../models/invoiceDetails');

// ====================== GET ALL INVOICE DETAILS ======================
router.get('/', async (req, res) => {
  try {
    const details = await InvoiceDetail.find()
      .populate('invoiceId')
      .populate('productId');

    return res.json(details);
  } catch (err) {
    console.error('Get invoice details error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== GET DETAIL BY ID ======================
router.get('/:id', async (req, res) => {
  try {
    const detail = await InvoiceDetail.findById(req.params.id)
      .populate('invoiceId')
      .populate('productId');

    if (!detail) {
      return res.status(404).json({ message: 'InvoiceDetail not found' });
    }

    return res.json(detail);
  } catch (err) {
    console.error('Get invoice detail by id error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== CREATE INVOICE DETAIL ======================
router.post('/', async (req, res) => {
  try {
    const { invoiceId, productId, quantity, price } = req.body;

    // Validate tối thiểu
    if (!invoiceId || !productId || !quantity) {
      return res.status(400).json({
        message: 'invoiceId, productId and quantity are required'
      });
    }

    const detail = new InvoiceDetail({
      invoiceId,
      productId,
      quantity,
      price
    });

    await detail.save();

    return res.status(201).json(detail);
  } catch (err) {
    console.error('Create invoice detail error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== UPDATE INVOICE DETAIL ======================
router.put('/:id', async (req, res) => {
  try {
    const detail = await InvoiceDetail.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!detail) {
      return res.status(404).json({ message: 'InvoiceDetail not found' });
    }

    return res.json(detail);
  } catch (err) {
    console.error('Update invoice detail error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== DELETE INVOICE DETAIL ======================
router.delete('/:id', async (req, res) => {
  try {
    const detail = await InvoiceDetail.findByIdAndDelete(req.params.id);

    if (!detail) {
      return res.status(404).json({ message: 'InvoiceDetail not found' });
    }

    return res.json({ message: 'InvoiceDetail deleted successfully' });
  } catch (err) {
    console.error('Delete invoice detail error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
