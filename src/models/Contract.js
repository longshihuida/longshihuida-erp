const mongoose = require('mongoose');

const ContractSchema = new mongoose.Schema({
  contractNo: { type: String, required: true, unique: true },
  quoteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quote' },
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
  paymentSchedule: [{
    phase: String,
    percentage: Number,
    amount: Number,
    dueDate: Date,
    status: { type: String, enum: ['待收款', '已收款'], default: '待收款' },
    paidDate: Date
  }],
  signDate: Date,
  deliveryDate: Date,
  status: { type: String, enum: ['草稿', '待签订', '执行中', '已完成'], default: '草稿' },
  salesRep: String,
  remark: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Contract', ContractSchema);
