// === models/invoices.js ===
const mongoose = require('mongoose');
const { Schema } = mongoose;

const invoiceSchema = new Schema(
  {
    // Khách hàng (tham chiếu model User)
    customerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Nhân viên lập hóa đơn (tham chiếu model User)
    staffId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Tổng tiền hóa đơn
    total: {
      type: Number,
      required: true,
      min: 0,
    },

    // Trạng thái hóa đơn (optional nhưng rất hay dùng)
    status: {
      type: String,
      enum: ['pending', 'paid', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

// Tránh lỗi OverwriteModelError khi hot reload
module.exports =
  mongoose.models.Invoice || mongoose.model('Invoice', invoiceSchema);
