// === models/invoiceDetails.js ===
const mongoose = require('mongoose');
const { Schema } = mongoose;

const invoiceDetailSchema = new Schema(
  {
    // Tham chiếu tới HÓA ĐƠN (model: Invoice)
    invoiceId: {
      type: Schema.Types.ObjectId,
      ref: 'Invoice',
      required: true,
    },

    // Tham chiếu tới SẢN PHẨM (model: Product)
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    unitPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    // Thành tiền = quantity * unitPrice
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

// 🔄 TỰ ĐỘNG TÍNH amount TRƯỚC KHI LƯU
invoiceDetailSchema.pre('save', function (next) {
  if (
    this.isModified('quantity') ||
    this.isModified('unitPrice') ||
    this.amount == null
  ) {
    this.amount = this.quantity * this.unitPrice;
  }
  next();
});

// Tránh lỗi OverwriteModelError khi hot-reload
module.exports =
  mongoose.models.InvoiceDetail ||
  mongoose.model('InvoiceDetail', invoiceDetailSchema);
