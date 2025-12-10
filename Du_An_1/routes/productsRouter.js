const express = require('express');
const router = express.Router();
const Product = require('../models/products');
const Category = require('../models/categories');

// Lấy tất cả sản phẩm, populate category
router.get('/', async (req, res) => {
  const products = await Product.find().populate('categoryId');
  res.json(products);
});

// Lấy chi tiết sản phẩm
router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id).populate('categoryId');
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Tạo sản phẩm
router.post('/', async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// Cập nhật sản phẩm
router.put('/:id', async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Xóa sản phẩm
router.delete('/:id', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
});

// Tìm kiếm theo tên sản phẩm
router.get('/search/:key', async (req, res) => {
  const products = await Product.find({ productName: { $regex: req.params.key, $options: 'i' } }).populate('categoryId');
  res.json(products);
});

module.exports = router;
