// === models/Category.js ===
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const categorySchema = new Schema({
  categoryId: { type: Number, required: true, unique: true }, // ID do bạn tự quản lý
  categoryName: { type: String, required: true }
}, { timestamps: true }); // tự động tạo createdAt & updatedAt

// Tránh lỗi khi Nodemon hot-reload
module.exports = mongoose.models.Category || mongoose.model('categories', categorySchema);
