const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoices');

// ====================== GET ALL INVOICES ======================
router.get('/', async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate('customerId', 'username fullName')
      .populate('staffId', 'username fullName');

    return res.json(invoices);
  } catch (err) {
    console.error('Get invoices error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== GET INVOICE BY ID ======================
router.get('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate('customerId', 'username fullName')
      .populate('staffId', 'username fullName');

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    return res.json(invoice);
  } catch (err) {
    console.error('Get invoice by id error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== CREATE INVOICE ======================
router.post('/', async (req, res) => {
  try {
    const { customerId, staffId, totalAmount, status } = req.body;

    // Validate tối thiểu (tuỳ theo schema của bạn)
    if (!customerId || !staffId) {
      return res.status(400).json({
        message: 'customerId and staffId are required'
      });
    }

    const invoice = new Invoice({
      customerId,
      staffId,
      totalAmount,
      status,
      ...req.body // nếu bạn còn các field khác như date, note...
    });

    await invoice.save();

    // populate lại cho đẹp
    const populatedInvoice = await Invoice.findById(invoice._id)
      .populate('customerId', 'username fullName')
      .populate('staffId', 'username fullName');

    return res.status(201).json(populatedInvoice);
  } catch (err) {
    console.error('Create invoice error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== UPDATE INVOICE ======================
router.put('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
      .populate('customerId', 'username fullName')
      .populate('staffId', 'username fullName');

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    return res.json(invoice);
  } catch (err) {
    console.error('Update invoice error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== DELETE INVOICE ======================
router.delete('/:id', async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndDelete(req.params.id);

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    return res.json({ message: 'Invoice deleted successfully' });
  } catch (err) {
    console.error('Delete invoice error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
