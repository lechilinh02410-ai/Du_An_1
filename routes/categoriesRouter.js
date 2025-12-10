const express = require('express');
const router = express.Router();
const Category = require('../models/categories');

// ======================== GET ALL CATEGORIES ========================
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    return res.json(categories);
  } catch (err) {
    console.error('Get categories error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ======================== SEARCH CATEGORY BY NAME ========================
router.get('/search/:key', async (req, res) => {
  try {
    const categories = await Category.find({
      categoryName: { $regex: req.params.key, $options: 'i' }
    });

    return res.json(categories);
  } catch (err) {
    console.error('Search category error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ======================== GET CATEGORY BY ID ========================
router.get('/:id', async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    return res.json(category);
  } catch (err) {
    console.error('Get category by id error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ======================== CREATE CATEGORY ========================
router.post('/', async (req, res) => {
  try {
    if (!req.body.categoryName) {
      return res.status(400).json({ message: 'categoryName is required' });
    }

    const category = new Category(req.body);
    await category.save();

    return res.status(201).json(category);
  } catch (err) {
    console.error('Create category error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ======================== UPDATE CATEGORY ========================
router.put('/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    return res.json(category);
  } catch (err) {
    console.error('Update category error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ======================== DELETE CATEGORY ========================
router.delete('/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    return res.json({ message: 'Category deleted successfully' });
  } catch (err) {
    console.error('Delete category error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
