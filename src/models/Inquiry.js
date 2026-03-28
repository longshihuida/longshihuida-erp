const mongoose = require('mongoose');

const InquirySchema = new mongoose.Schema({
  inquiryNo: { type: String, required: true, unique: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  customerName: String,
  contactName: String,
  contactPhone: String,
  productType: String,
  requirements: {
    style: String,
    size: {
      length: Number,
      width: Number,
      height: Number
    },
    quantity: Number,
    special: String,
    urgency: String
  },
  customerLevel: { type: String, enum: ['VIP', '普通'], default: '普通' },
  status: { type: String, enum: ['待设计', '设计中', '待报价', '已报价', '已关闭'], default: '待设计' },
  salesRep: String,
  deadline: Date,
  description: String,
  remark: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Inquiry', InquirySchema);
