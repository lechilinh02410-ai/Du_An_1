// === models/User.js ===
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' }, // user hoặc staff/admin
  fullName: String,
  phoneNumber: String,
  address: String,
  position: String,
  salary: Number
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model('users', userSchema);
