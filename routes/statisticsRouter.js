const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoices');
const InvoiceDetail = require('../models/invoiceDetails');
// 2 cái dưới không bắt buộc dùng trực tiếp, nhưng để đây cũng không sao
const Product = require('../models/products');
const User = require('../models/users');
const mongoose = require('mongoose');

// ====================== 1️⃣ DOANH THU THEO NGÀY ======================
/**
 * GET /statistics/revenue
 * Trả về:
 * [
 *   { _id: "2025-12-01", totalRevenue: 5000000, count: 3 },
 *   ...
 * ]
 */
router.get('/revenue', async (req, res) => {
  try {
    const revenue = await Invoice.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          totalRevenue: { $sum: "$total" },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    return res.json(revenue);
  } catch (err) {
    console.error('Statistics /revenue error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== 2️⃣ TOP SẢN PHẨM BÁN CHẠY ======================
/**
 * GET /statistics/top-products?limit=10
 */
router.get('/top-products', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const topProducts = await InvoiceDetail.aggregate([
      {
        $group: {
          _id: "$productId",
          totalQuantity: { $sum: "$quantity" },
          totalRevenue: { $sum: "$amount" } // đảm bảo field này tồn tại trong InvoiceDetail
        }
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: "products",          // tên collection trong MongoDB
          localField: "_id",         // _id ở đây chính là productId
          foreignField: "_id",       // so với _id của Product
          as: "product"
        }
      },
      { $unwind: "$product" }
    ]);

    return res.json(topProducts);
  } catch (err) {
    console.error('Statistics /top-products error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== 3️⃣ TOP KHÁCH HÀNG MUA NHIỀU ======================
/**
 * GET /statistics/top-customers?limit=10
 */
router.get('/top-customers', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const topCustomers = await Invoice.aggregate([
      {
        $group: {
          _id: "$customerId",
          totalSpent: { $sum: "$total" },
          invoiceCount: { $sum: 1 }
        }
      },
      { $sort: { totalSpent: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: "users",            // tên collection trong MongoDB
          localField: "_id",        // _id ở đây là customerId
          foreignField: "_id",      // so với _id của User
          as: "customer"
        }
      },
      { $unwind: "$customer" }
    ]);

    return res.json(topCustomers);
  } catch (err) {
    console.error('Statistics /top-customers error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
