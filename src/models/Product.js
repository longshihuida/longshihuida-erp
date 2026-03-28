const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  subCategory: String,
  type: { type: String, enum: ['标准产品', '定制产品'], default: '标准产品' },
  status: { type: String, enum: ['已发布', '草稿'], default: '草稿' },
  
  // 业务端视图
  businessView: {
    mainImages: [{ url: String, description: String }],
    approximateSize: {
      length: Number,
      width: Number,
      height: Number,
      unit: { type: String, default: 'mm' }
    },
    referencePrice: {
      min: Number,
      max: Number,
      unit: { type: String, default: '元' }
    },
    description: String,
    sellingPoints: [String],
    material: String,
    style: String
  },
  
  // 车间端视图
  workshopView: {
    designImages: [{ url: String }],
    drawings: [{
      name: String,
      version: { type: String, default: 'V1.0' },
      dwgUrl: String,
      pdfUrl: String,
      previewUrl: String
    }],
    detailSize: {
      length: Number,
      width: Number,
      height: Number,
      unit: { type: String, default: 'mm' },
      tolerance: String
    },
    bom: [{
      name: String,
      spec: String,
      quantity: Number,
      unit: String,
      remark: String
    }],
    processRoute: [{
      seq: Number,
      name: String,
      device: String,
      standardTime: Number,
      qualityStandard: String
    }],
    qualityStandard: String
  },
  
  // 发货端视图
  shippingView: {
    explodedView: { url: String },
    parts: [{
      seq: Number,
      name: String,
      quantity: Number,
      image: String,
      checkPoints: [String]
    }],
    packaging: {
      material: String,
      method: String,
      notes: String
    },
    installOrder: [String],
    siteRequirements: String
  },
  
  // 价格信息
  priceInfo: {
    costPrice: Number,
    coefficient: Number,
    minPrice: Number,
    maxPrice: Number
  },
  
  // 属性
  attributes: [{
    name: String,
    value: String,
    unit: String
  }],
  
  // 生产周期
  productionCycle: { type: Number, default: 30 },
  
  // 元数据
  createdBy: String,
  updatedBy: String
}, {
  timestamps: true
});

// 索引
ProductSchema.index({ code: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ name: 'text', code: 'text' });

module.exports = mongoose.model('Product', ProductSchema);
