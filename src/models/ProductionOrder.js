const mongoose = require('mongoose');

const ProductionOrderSchema = new mongoose.Schema({
  orderNo: { type: String, required: true, unique: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  customerName: String,
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  productName: String,
  quantity: { type: Number, required: true },
  priority: { type: String, enum: ['加急', '普通', 'VIP优先'], default: '普通' },
  deliveryDate: Date,
  specialRequirements: String,
  status: { type: String, enum: ['待排产', '生产中', '已完成'], default: '待排产' },
  workOrders: [{
    workshop: String,
    status: { type: String, enum: ['待开始', '进行中', '已完成'], default: '待开始' },
    progress: { type: Number, default: 0 },
    startDate: Date,
    endDate: Date
  }],
  createdBy: String
}, {
  timestamps: true
});

module.exports = mongoose.model('ProductionOrder', ProductionOrderSchema);
