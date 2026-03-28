const mongoose = require('mongoose');

const StockRecordSchema = new mongoose.Schema({
  type: { type: String, enum: ['in', 'out'], required: true },
  subType: String,
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  productName: String,
  quantity: { type: Number, required: true },
  warehouseId: String,
  warehouseName: String,
  supplier: String,
  customer: String,
  orderNo: String,
  operator: String,
  remark: String
}, {
  timestamps: true
});

module.exports = mongoose.model('StockRecord', StockRecordSchema);
