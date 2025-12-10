const express = require('express');
const router = express.Router();
const Category = require('../models/categories');

// Lấy tất cả danh mục
router.get('/', async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

// Lấy chi tiết danh mục
router.get('/:id', async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  res.json(category);
});

// Tạo danh mục mới
router.post('/', async (req, res) => {
  const category = new Category(req.body);
  await category.save();
  res.json(category);
});

// Cập nhật danh mục
router.put('/:id', async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) return res.status(404).json({ message: 'Category not found' });
  res.json(category);
});

// Xóa danh mục
router.delete('/:id', async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  res.json({ message: 'Category deleted' });
});

// Tìm kiếm danh mục theo tên
router.get('/search/:key', async (req, res) => {
  const categories = await Category.find({ categoryName: { $regex: req.params.key, $options: 'i' } });
  res.json(categories);
});

module.exports = router;
