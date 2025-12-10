const express = require('express');
const router = express.Router();
const Invoice = require('../models/invoices');
const InvoiceDetail = require('../models/invoiceDetails');
const Product = require('../models/products');
const User = require('../models/users');
const mongoose = require('mongoose');

// 1️⃣ Doanh thu theo ngày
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
    res.json(revenue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2️⃣ Top sản phẩm bán chạy
router.get('/top-products', async (req, res) => {
  try {
    const topProducts = await InvoiceDetail.aggregate([
      {
        $group: {
          _id: "$productId",
          totalQuantity: { $sum: "$quantity" },
          totalRevenue: { $sum: "$amount" }
        }
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product"
        }
      },
      { $unwind: "$product" }
    ]);
    res.json(topProducts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3️⃣ Top khách hàng mua nhiều
router.get('/top-customers', async (req, res) => {
  try {
    const topCustomers = await Invoice.aggregate([
      {
        $group: {
          _id: "$customerId",
          totalSpent: { $sum: "$total" },
          invoiceCount: { $sum: 1 }
        }
      },
      { $sort: { totalSpent: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "customer"
        }
      },
      { $unwind: "$customer" }
    ]);
    res.json(topCustomers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
