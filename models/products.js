// === models/products.js ===
const mongoose = require('mongoose');
const { Schema } = mongoose;

const productSchema = new Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true, // bỏ khoảng trắng thừa 2 đầu
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    quantity: {
      type: Number,
      default: 0,
      min: 0,
    },

    image: {
      type: String, // có thể là URL ảnh
    },

    // Tham chiếu tới Category (model: Category)
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

// Tránh lỗi OverwriteModelError khi hot reload / nodemon
module.exports =
  mongoose.models.Product || mongoose.model('Product', productSchema);
