const express = require('express');
const router = express.Router();
const User = require('../models/users');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Secret key cho JWT (thực tế nên để trong .env)
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here';

// ======================= REGISTER =======================
router.post('/register', async (req, res) => {
  try {
    const { username, password, role, fullName } = req.body;

    // Kiểm tra thiếu dữ liệu
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    // Kiểm tra trùng username
    const existedUser = await User.findOne({ username });
    if (existedUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Hash mật khẩu
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      password: hashedPassword,
      role: role || 'user', // nếu không gửi role thì mặc định là "user"
      fullName
    });

    await user.save();

    return res.status(201).json({ message: 'User registered successfully' });

  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ======================= LOGIN =======================
router.post('/login', async (req, res) => {
  try {
    const { username, password, role } = req.body;  // role từ client (Android) gửi lên

    // Kiểm tra thiếu dữ liệu
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Nếu client chọn "admin" mà account trong DB không phải admin -> chặn
    if (role === 'admin' && user.role !== 'admin') {
      return res.status(403).json({ message: 'You are not admin' });
    }

    // So sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    // Tạo token JWT
    const token = jwt.sign(
      { id: user._id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.json({
      message: 'Login successful',
      token,
      role: user.role,        // gửi lại role cho Android xử lý UI
      fullName: user.fullName // optional
    });

  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ======================= AUTH MIDDLEWARE =======================
function authMiddleware(req, res, next) {
  // Header dạng: Authorization: Bearer <token>
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, username, role, iat, exp }
    next();
  } catch (err) {
    console.error('JWT verify error:', err);
    return res.status(401).json({ message: 'Invalid token' });
  }
}

module.exports = { router, authMiddleware };
