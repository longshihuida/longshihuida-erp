const mongoose = require('mongoose');
const Product = require('./src/modules/product/models/Product');

// 连接数据库
mongoose.connect('mongodb://localhost:27017/longshihuida-erp');

// 示例产品数据
const sampleProducts = [
  {
    code: 'P-001',
    name: '不锈钢展示柜',
    category: '金属制品',
    subCategory: '展示柜',
    type: '标准产品',
    status: '已发布',
    businessView: {
      mainImages: [
        { url: '/uploads/products/P001-1.jpg', description: '正面效果图' }
      ],
      approximateSize: { length: 1500, width: 800, height: 2000 },
      material: '304不锈钢拉丝',
      style: '现代简约',
      referencePrice: 6500,
      productionCycle: 15
    },
    bom: {
      items: [
        { code: 'M001', name: '304不锈钢板', specification: '1.2mm', quantity: 5, unit: '㎡', unitPrice: 200 },
        { code: 'M002', name: 'LED灯带', specification: '12V', quantity: 2, unit: 'm', unitPrice: 50 },
        { code: 'M003', name: '不锈钢管', specification: '25mm', quantity: 4, unit: 'm', unitPrice: 30 }
      ]
    },
    processRoute: [
      { sequence: 10, name: '下料', workHours: 2, equipment: '切割机' },
      { sequence: 20, name: '焊接', workHours: 4, equipment: '焊机' },
      { sequence: 30, name: '打磨', workHours: 2, equipment: '打磨机' },
      { sequence: 40, name: '喷涂', workHours: 3, equipment: '喷涂设备' },
      { sequence: 50, name: '组装', workHours: 2, equipment: null }
    ],
    shippingList: {
      items: [
        { name: '柜体主体', quantity: 1, unit: '个', packaging: '木架包装' },
        { name: '层板', quantity: 3, unit: '块', packaging: '纸箱包装' },
        { name: 'LED灯带', quantity: 2, unit: 'm', packaging: '已预装' },
        { name: '螺丝包', quantity: 1, unit: '包', packaging: '配件包' },
        { name: '说明书', quantity: 1, unit: '份', packaging: '随货' },
        { name: '合格证', quantity: 1, unit: '份', packaging: '随货' }
      ]
    }
  },
  {
    code: 'P-002',
    name: '木质接待台',
    category: '木质制品',
    subCategory: '接待台',
    type: '标准产品',
    status: '已发布',
    businessView: {
      mainImages: [
        { url: '/uploads/products/P002-1.jpg', description: '效果图' }
      ],
      approximateSize: { length: 2000, width: 600, height: 1100 },
      material: '实木多层板+木皮',
      style: '中式',
      referencePrice: 4500,
      productionCycle: 12
    },
    bom: {
      items: [
        { code: 'M101', name: '实木多层板', specification: '18mm', quantity: 3, unit: '张', unitPrice: 180 },
        { code: 'M102', name: '木皮', specification: '胡桃木', quantity: 10, unit: '㎡', unitPrice: 80 },
        { code: 'M103', name: '五金件', specification: '合页/拉手', quantity: 1, unit: '套', unitPrice: 150 }
      ]
    },
    processRoute: [
      { sequence: 10, name: '开料', workHours: 2, equipment: '推台锯' },
      { sequence: 20, name: '贴皮', workHours: 4, equipment: '压皮机' },
      { sequence: 30, name: '封边', workHours: 2, equipment: '封边机' },
      { sequence: 40, name: '打孔', workHours: 1, equipment: '排钻' },
      { sequence: 50, name: '组装', workHours: 3, equipment: null }
    ],
    shippingList: {
      items: [
        { name: '接待台主体', quantity: 1, unit: '个', packaging: '木架包装' },
        { name: '抽屉组件', quantity: 2, unit: '个', packaging: '纸箱包装' },
        { name: '五金包', quantity: 1, unit: '包', packaging: '配件包' },
        { name: '说明书', quantity: 1, unit: '份', packaging: '随货' }
      ]
    }
  },
  {
    code: 'P-003',
    name: '海鲜池',
    category: '海鲜池',
    subCategory: '单层海鲜池',
    type: '标准产品',
    status: '已发布',
    businessView: {
      mainImages: [
        { url: '/uploads/products/P003-1.jpg', description: '效果图' }
      ],
      approximateSize: { length: 1200, width: 800, height: 900 },
      material: '304不锈钢+钢化玻璃',
      style: '现代',
      referencePrice: 8500,
      productionCycle: 18
    },
    bom: {
      items: [
        { code: 'M201', name: '304不锈钢板', specification: '1.5mm', quantity: 4, unit: '㎡', unitPrice: 220 },
        { code: 'M202', name: '钢化玻璃', specification: '12mm', quantity: 2, unit: '㎡', unitPrice: 150 },
        { code: 'M203', name: '制冷设备', specification: '1.5P', quantity: 1, unit: '套', unitPrice: 2800 }
      ]
    },
    processRoute: [
      { sequence: 10, name: '下料', workHours: 2, equipment: '切割机' },
      { sequence: 20, name: '焊接', workHours: 4, equipment: '焊机' },
      { sequence: 30, name: '安装玻璃', workHours: 2, equipment: null },
      { sequence: 40, name: '安装制冷', workHours: 3, equipment: null },
      { sequence: 50, name: '调试', workHours: 2, equipment: null }
    ],
    shippingList: {
      items: [
        { name: '海鲜池主体', quantity: 1, unit: '个', packaging: '木架+泡沫' },
        { name: '制冷设备', quantity: 1, unit: '套', packaging: '纸箱包装' },
        { name: '配件包', quantity: 1, unit: '包', packaging: '配件包' },
        { name: '说明书', quantity: 1, unit: '份', packaging: '随货' }
      ]
    }
  }
];

// 导入数据
async function initProducts() {
  try {
    // 清空现有数据
    await Product.deleteMany({});
    console.log('已清空现有产品数据');
    
    // 插入示例数据
    const result = await Product.insertMany(sampleProducts);
    console.log(`成功导入 ${result.length} 个产品`);
    
    // 显示导入的产品
    result.forEach(p => {
      console.log(`- ${p.code}: ${p.name} (${p.category})`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('导入失败:', error);
    process.exit(1);
  }
}

initProducts();
