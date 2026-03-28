const mongoose = require('mongoose');

const InventorySchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  productName: String,
  productCode: String,
  warehouseId: String,
  warehouseName: String,
  quantity: { type: Number, default: 0 },
  safetyStock: { type: Number, default: 10 },
  status: { type: String, enum: ['正常', '预警', '不足'], default: '正常' }
}, {
  timestamps: true
});

module.exports = mongoose.model('Inventory', InventorySchema);
