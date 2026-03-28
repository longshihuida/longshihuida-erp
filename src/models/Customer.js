const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: String,
  phone: String,
  email: String,
  address: String,
  level: { type: String, enum: ['VIP', '普通'], default: '普通' },
  industry: String,
  source: String,
  remark: String,
  status: { type: String, enum: ['活跃', ' inactive'], default: '活跃' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Customer', CustomerSchema);
