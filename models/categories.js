// === models/categories.js ===
const mongoose = require('mongoose');
const { Schema } = mongoose;

const categorySchema = new Schema(
  {
    categoryName: {
      type: String,
      required: true,
      trim: true,
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

// Không tạo bất kỳ unique index nào ngoài _id
categorySchema.set('autoIndex', false);

// Xuất model
module.exports =
  mongoose.models.Category || mongoose.model('Category', categorySchema);
