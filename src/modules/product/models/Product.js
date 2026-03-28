const mongoose = require('mongoose');

// 产品主表
const productSchema = new mongoose.Schema({
  // 基础信息
  code: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  name: {
    type: String,
    required: true,
    index: true
  },
  category: {
    type: String,
    required: true,
    enum: ['金属制品', '木质制品', '海鲜池'],
    index: true
  },
  subCategory: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['标准产品', '非标产品', '历史非标'],
    default: '标准产品'
  },
  status: {
    type: String,
    required: true,
    enum: ['草稿', '已发布', '已停用'],
    default: '草稿'
  },
  
  // 业务端资料（销售看）
  businessView: {
    mainImages: [{  // 效果图
      url: String,
      thumbnailUrl: String,
      description: String
    }],
    approximateSize: {  // 大致尺寸
      length: Number,
      width: Number,
      height: Number,
      unit: { type: String, default: 'mm' }
    },
    referencePrice: {  // 参考价格
      min: Number,
      max: Number,
      unit: { type: String, default: '元' }
    },
    description: String,  // 产品描述
    sellingPoints: [String],  // 卖点
    similarCases: [{  // 类似案例
      projectId: mongoose.Schema.Types.ObjectId,
      customer: String,
      finalPrice: Number,
      date: Date
    }]
  },
  
  // 车间端资料（工人看）
  workshopView: {
    designImages: [{  // 效果图
      url: String,
      thumbnailUrl: String
    }],
    drawings: [{  // 加工图纸
      name: String,
      dwgUrl: String,  // 原始DWG
      pdfUrl: String,  // PDF预览
      previewUrl: String,  // 预览图
      version: String
    }],
    detailSize: {  // 详细尺寸
      length: Number,
      width: Number,
      height: Number,
      unit: { type: String, default: 'mm' },
      tolerance: String  // 公差
    },
    bom: [{  // BOM清单
      name: String,
      spec: String,
      quantity: Number,
      unit: String,
      remark: String
    }],
    processRoute: [{  // 工艺路线
      seq: Number,
      name: String,
      device: String,
      masParams: {
        power: Number,
        speed: Number,
        other: mongoose.Schema.Types.Mixed
      },
      standardTime: Number,  // 标准工时(分钟)
      qualityStandard: String
    }],
    qualityStandard: String  // 质量标准
  },
  
  // 发货端资料（发货员看）
  shippingView: {
    explodedView: {  // 拆件爆炸图
      url: String,
      thumbnailUrl: String
    },
    parts: [{  // 配件清单
      seq: Number,
      name: String,
      quantity: Number,
      image: String,
      checkPoints: [String],  // 检查要点
      remark: String
    }],
    packaging: {  // 包装要求
      material: String,
      method: String,
      notes: String
    },
    installOrder: [String],  // 安装顺序
    siteRequirements: String  // 现场环境要求
  },
  
  // 价格信息
  priceInfo: {
    costPrice: Number,  // 成本价
    coefficient: { type: Number, default: 1.3 },  // 系数
    minPrice: Number,  // 最低价
    maxPrice: Number,  // 最高价
    historyPrices: [{  // 历史成交价
      date: Date,
      price: Number,
      customer: String
    }]
  },
  
  // 非标审批信息（非标产品用）
  customApproval: {
    isCustom: { type: Boolean, default: false },
    inquiryId: mongoose.Schema.Types.ObjectId,
    customerId: mongoose.Schema.Types.ObjectId,
    estimatedPrice: Number,
    costPrice: Number,
    finalPrice: Number,
    status: {
      type: String,
      enum: ['待审批', '核算中', '待确认', '已通过', '已拒绝'],
      default: '待审批'
    },
    submitter: mongoose.Schema.Types.ObjectId,
    approver: mongoose.Schema.Types.ObjectId,
    submitTime: Date,
    approveTime: Date,
    remark: String
  },
  
  // 属性
  attributes: [{
    name: String,
    value: String,
    unit: String
  }],
  
  // 元数据
  createdBy: mongoose.Schema.Types.ObjectId,
  updatedBy: mongoose.Schema.Types.ObjectId,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  version: { type: Number, default: 1 }
});

// 索引
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ category: 1, subCategory: 1 });
productSchema.index({ status: 1, type: 1 });

// 更新时间
productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);
