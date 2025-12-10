const express = require('express');
const router = express.Router();
const Product = require('../models/products');
const Category = require('../models/categories');

// ====================== SEARCH (đặt trước :id để tránh xung đột) ======================
router.get('/search/:key', async (req, res) => {
  try {
    const products = await Product.find({
      productName: { $regex: req.params.key, $options: 'i' }
    }).populate('categoryId');

    return res.json(products);
  } catch (err) {
    console.error('Search product error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== GET ALL PRODUCTS ======================
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('categoryId');
    return res.json(products);
  } catch (err) {
    console.error('Get products error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== GET PRODUCT BY ID ======================
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('categoryId');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(product);
  } catch (err) {
    console.error('Get product by id error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== CREATE PRODUCT ======================
router.post('/', async (req, res) => {
  try {
    const { productName, price, categoryId } = req.body;

    // Validate dữ liệu bắt buộc
    if (!productName || !price || !categoryId) {
      return res.status(400).json({
        message: 'productName, price and categoryId are required'
      });
    }

    // Kiểm tra category có tồn tại không
    const categoryExists = await Category.findById(categoryId);
    if (!categoryExists) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const product = new Product(req.body);
    await product.save();

    const populated = await Product.findById(product._id).populate('categoryId');

    return res.status(201).json(populated);
  } catch (err) {
    console.error('Create product error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== UPDATE PRODUCT ======================
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('categoryId');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(product);
  } catch (err) {
    console.error('Update product error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ====================== DELETE PRODUCT ======================
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Delete product error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
