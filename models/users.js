// === models/User.js ===
const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 4,
    },

    role: {
      type: String,
      enum: ['user', 'staff', 'admin'], // giới hạn quyền hợp lệ
      default: 'user',
    },

    fullName: {
      type: String,
      trim: true,
    },

    phoneNumber: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    position: {
      type: String,
      trim: true,
    },

    salary: {
      type: Number,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Tránh lỗi OverwriteModelError khi reload
module.exports =
  mongoose.models.User || mongoose.model('User', userSchema);
