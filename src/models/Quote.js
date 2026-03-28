const mongoose = require('mongoose');

const QuoteSchema = new mongoose.Schema({
  quoteNo: { type: String, required: true, unique: true },
  inquiryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inquiry' },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  customerName: String,
  items: [{
    productId: String,
    productName: String,
    quantity: Number,
    unitPrice: Number,
    amount: Number
  }],
  totalAmount: Number,
  deliveryDays: Number,
  paymentTerms: String,
  validUntil: Date,
  status: { type: String, enum: ['草稿', '待审批', '已通过', '已拒绝'], default: '草稿' },
  salesRep: String,
  remark: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Quote', QuoteSchema);
