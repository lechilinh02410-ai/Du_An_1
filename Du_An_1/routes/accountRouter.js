const express = require('express');
const router = express.Router();
const User = require('../models/users');

// Lấy tất cả user
router.get('/', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Lấy chi tiết user
router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Tạo user
router.post('/', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

// Cập nhật user
router.put('/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// Xóa user
router.delete('/:id', async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ message: 'User deleted' });
});

// Tìm kiếm user theo username hoặc fullName
router.get('/search/:key', async (req, res) => {
  const users = await User.find({
    $or: [
      { username: { $regex: req.params.key, $options: 'i' } },
      { fullName: { $regex: req.params.key, $options: 'i' } }
    ]
  });
  res.json(users);
});

module.exports = router;
