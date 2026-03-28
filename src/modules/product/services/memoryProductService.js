// 内存存储服务 - 用于开发和测试
// 使用简单ID生成器替代uuid
const generateId = () => 'prod-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

// 内存数据库
const memoryDB = {
  products: [],
  categories: {
    '金属制品': ['不锈钢柜', '不锈钢架', '不锈钢台面'],
    '木质制品': ['木质柜', '木质台面', '木质装饰'],
    '海鲜池': ['单层海鲜池', '多层海鲜池', '定制海鲜池']
  }
};

class MemoryProductService {
  constructor() {
    this.products = memoryDB.products;
    this.categories = memoryDB.categories;
    this.initSampleData();
  }

  // 初始化示例数据
  initSampleData() {
    if (this.products.length === 0) {
      const sampleProducts = [
        {
          _id: 'prod-001',
          code: 'JS202503230001',
          name: '不锈钢展示柜-标准款',
          category: '金属制品',
          subCategory: '不锈钢柜',
          type: '标准产品',
          status: '已发布',
          businessView: {
            mainImages: [
              { url: '/uploads/products/JS001-main1.jpg', description: '正面效果图' }
            ],
            approximateSize: { length: 1200, width: 600, height: 1800, unit: 'mm' },
            referencePrice: { min: 3500, max: 4500, unit: '元' },
            description: '304不锈钢材质，拉丝表面处理',
            sellingPoints: ['304不锈钢', '拉丝表面', 'LED灯带']
          },
          workshopView: {
            designImages: [{ url: '/uploads/products/JS001-design1.jpg' }],
            drawings: [
              {
                name: '加工图纸',
                dwgUrl: '/uploads/drawings/JS001.dwg',
                pdfUrl: '/uploads/drawings/JS001.pdf',
                previewUrl: '/uploads/drawings/JS001-preview.jpg',
                version: 'V1.0'
              }
            ],
            detailSize: { length: 1200, width: 600, height: 1800, unit: 'mm', tolerance: '±2mm' },
            bom: [
              { name: '304不锈钢板', spec: '1.2mm', quantity: 5, unit: '张', remark: '拉丝面' }
            ],
            processRoute: [
              { seq: 1, name: '下料', device: '激光切割机', standardTime: 30, qualityStandard: '尺寸误差±1mm' },
              { seq: 2, name: '折弯', device: '数控折弯机', standardTime: 45, qualityStandard: '角度误差±0.5°' },
              { seq: 3, name: '焊接', device: '氩弧焊机', standardTime: 60, qualityStandard: '焊缝平整' }
            ],
            qualityStandard: '表面无划痕，焊接牢固'
          },
          shippingView: {
            explodedView: { url: '/uploads/products/JS001-exploded.jpg' },
            parts: [
              { seq: 1, name: '柜体框架', quantity: 1, image: '/uploads/parts/JS001-frame.jpg', checkPoints: ['无变形', '焊接牢固'] },
              { seq: 2, name: '层板', quantity: 3, image: '/uploads/parts/JS001-shelf.jpg', checkPoints: ['表面平整'] }
            ],
            packaging: { material: '木箱+泡沫', method: '整体包装', notes: '易碎面朝上' },
            installOrder: ['安装框架', '装入层板', '安装灯带'],
            siteRequirements: '需要220V电源'
          },
          priceInfo: {
            costPrice: 2800,
            coefficient: 1.4,
            minPrice: 3500,
            maxPrice: 4500
          },
          attributes: [
            { name: '材质', value: '304不锈钢', unit: '' },
            { name: '表面', value: '拉丝', unit: '' }
          ],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          _id: 'prod-002',
          code: 'MZ202503230001',
          name: '木质收银台-标准款',
          category: '木质制品',
          subCategory: '木质柜',
          type: '标准产品',
          status: '已发布',
          businessView: {
            mainImages: [{ url: '/uploads/products/MZ001-main1.jpg', description: '整体效果图' }],
            approximateSize: { length: 1500, width: 600, height: 1100, unit: 'mm' },
            referencePrice: { min: 2800, max: 3800, unit: '元' },
            description: 'E0级环保板材，钢琴烤漆',
            sellingPoints: ['E0级环保', '钢琴烤漆', '大容量储物']
          },
          workshopView: {
            designImages: [{ url: '/uploads/products/MZ001-design1.jpg' }],
            drawings: [{
              name: '加工图纸',
              dwgUrl: '/uploads/drawings/MZ001.dwg',
              pdfUrl: '/uploads/drawings/MZ001.pdf',
              previewUrl: '/uploads/drawings/MZ001-preview.jpg',
              version: 'V1.0'
            }],
            detailSize: { length: 1500, width: 600, height: 1100, unit: 'mm', tolerance: '±3mm' },
            bom: [
              { name: 'E0级密度板', spec: '18mm', quantity: 3, unit: '张', remark: '柜体用' }
            ],
            processRoute: [
              { seq: 1, name: '开料', device: '精密裁板锯', standardTime: 20, qualityStandard: '尺寸精准' },
              { seq: 2, name: '封边', device: '封边机', standardTime: 30, qualityStandard: '封边平整' }
            ],
            qualityStandard: '表面无划痕，抽屉推拉顺畅'
          },
          shippingView: {
            explodedView: { url: '/uploads/products/MZ001-exploded.jpg' },
            parts: [
              { seq: 1, name: '柜体', quantity: 1, image: '/uploads/parts/MZ001-body.jpg', checkPoints: ['表面无划痕'] },
              { seq: 2, name: '抽屉', quantity: 2, image: '/uploads/parts/MZ001-drawer.jpg', checkPoints: ['推拉顺畅'] }
            ],
            packaging: { material: '纸箱+泡沫', method: '拆分包装', notes: '防潮' },
            installOrder: ['组装柜体', '安装抽屉'],
            siteRequirements: '室内环境'
          },
          priceInfo: {
            costPrice: 2000,
            coefficient: 1.5,
            minPrice: 2800,
            maxPrice: 3800
          },
          attributes: [
            { name: '材质', value: 'E0级密度板', unit: '' },
            { name: '表面', value: '钢琴烤漆', unit: '' }
          ],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          _id: 'prod-003',
          code: 'HXC202503230001',
          name: '海鲜池-单层标准款',
          category: '海鲜池',
          subCategory: '单层海鲜池',
          type: '标准产品',
          status: '已发布',
          businessView: {
            mainImages: [{ url: '/uploads/products/HXC001-main1.jpg', description: '效果图' }],
            approximateSize: { length: 2000, width: 800, height: 900, unit: 'mm' },
            referencePrice: { min: 8500, max: 12000, unit: '元' },
            description: '循环水系统，恒温控制',
            sellingPoints: ['循环水系统', '恒温控制', '增氧系统']
          },
          workshopView: {
            designImages: [{ url: '/uploads/products/HXC001-design1.jpg' }],
            drawings: [{
              name: '加工图纸',
              dwgUrl: '/uploads/drawings/HXC001.dwg',
              pdfUrl: '/uploads/drawings/HXC001.pdf',
              previewUrl: '/uploads/drawings/HXC001-preview.jpg',
              version: 'V1.0'
            }],
            detailSize: { length: 2000, width: 800, height: 900, unit: 'mm', tolerance: '±5mm' },
            bom: [
              { name: '不锈钢板', spec: '1.5mm 316', quantity: 8, unit: '张', remark: '耐腐蚀' }
            ],
            processRoute: [
              { seq: 1, name: '下料', device: '激光切割机', standardTime: 40, qualityStandard: '尺寸精准' },
              { seq: 2, name: '焊接', device: '氩弧焊机', standardTime: 120, qualityStandard: '焊缝平整，无渗漏' }
            ],
            qualityStandard: '无渗漏，设备运行正常'
          },
          shippingView: {
            explodedView: { url: '/uploads/products/HXC001-exploded.jpg' },
            parts: [
              { seq: 1, name: '池体', quantity: 1, image: '/uploads/parts/HXC001-tank.jpg', checkPoints: ['无变形', '无渗漏'] },
              { seq: 2, name: '循环水泵', quantity: 1, image: '/uploads/parts/HXC001-pump.jpg', checkPoints: ['运行正常'] }
            ],
            packaging: { material: '木箱+泡沫', method: '整体包装', notes: '防水防潮' },
            installOrder: ['安装池体', '连接管路', '安装设备'],
            siteRequirements: '需要220V电源，排水口'
          },
          priceInfo: {
            costPrice: 6500,
            coefficient: 1.4,
            minPrice: 8500,
            maxPrice: 12000
          },
          attributes: [
            { name: '材质', value: '316不锈钢', unit: '' },
            { name: '容积', value: '500', unit: 'L' }
          ],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
      this.products.push(...sampleProducts);
      console.log('✅ 示例数据已加载:', this.products.length, '个产品');
    }
  }

  // 生成产品编码
  generateProductCode(category) {
    const prefixMap = {
      '金属制品': 'JS',
      '木质制品': 'MZ',
      '海鲜池': 'HXC'
    };
    const prefix = prefixMap[category] || 'CP';
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const count = this.products.filter(p => p.code.startsWith(`${prefix}${date}`)).length;
    return `${prefix}${date}${String(count + 1).padStart(4, '0')}`;
  }

  // 创建产品
  async createProduct(productData) {
    const code = await this.generateProductCode(productData.category);
    const product = {
      _id: generateId(),
      code,
      ...productData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.products.push(product);
    return product;
  }

  // 获取产品列表
  async getProducts(query = {}) {
    const { page = 1, limit = 20, category, subCategory, type, status, keyword } = query;
    
    let filtered = [...this.products];
    
    if (category) filtered = filtered.filter(p => p.category === category);
    if (subCategory) filtered = filtered.filter(p => p.subCategory === subCategory);
    if (type) filtered = filtered.filter(p => p.type === type);
    if (status) filtered = filtered.filter(p => p.status === status);
    if (keyword) {
      filtered = filtered.filter(p => 
        p.name.includes(keyword) || p.code.includes(keyword)
      );
    }
    
    const total = filtered.length;
    const start = (page - 1) * limit;
    const end = start + parseInt(limit);
    const products = filtered.slice(start, end);
    
    return {
      products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  // 获取产品详情
  async getProductById(id) {
    return this.products.find(p => p._id === id);
  }

  // 获取业务端视图
  async getBusinessView(id) {
    const product = this.products.find(p => p._id === id);
    if (!product) return null;
    return {
      _id: product._id,
      code: product.code,
      name: product.name,
      category: product.category,
      subCategory: product.subCategory,
      type: product.type,
      businessView: product.businessView,
      priceInfo: product.priceInfo
    };
  }

  // 获取车间端视图
  async getWorkshopView(id) {
    const product = this.products.find(p => p._id === id);
    if (!product) return null;
    return {
      _id: product._id,
      code: product.code,
      name: product.name,
      category: product.category,
      workshopView: product.workshopView,
      attributes: product.attributes
    };
  }

  // 获取发货端视图
  async getShippingView(id) {
    const product = this.products.find(p => p._id === id);
    if (!product) return null;
    return {
      _id: product._id,
      code: product.code,
      name: product.name,
      category: product.category,
      shippingView: product.shippingView
    };
  }

  // 更新产品
  async updateProduct(id, updateData) {
    const index = this.products.findIndex(p => p._id === id);
    if (index === -1) return null;
    
    this.products[index] = {
      ...this.products[index],
      ...updateData,
      updatedAt: new Date()
    };
    return this.products[index];
  }

  // 删除产品
  async deleteProduct(id) {
    const index = this.products.findIndex(p => p._id === id);
    if (index === -1) return null;
    
    this.products[index].status = '已停用';
    this.products[index].updatedAt = new Date();
    return this.products[index];
  }

  // 获取分类
  async getCategories() {
    return this.categories;
  }

  // 搜索产品
  async searchProducts(keyword, category, limit = 10) {
    let filtered = this.products.filter(p => p.status === '已发布');
    
    if (keyword) {
      // 支持中文搜索
      filtered = filtered.filter(p => {
        const nameMatch = p.name && p.name.indexOf(keyword) !== -1;
        const codeMatch = p.code && p.code.indexOf(keyword) !== -1;
        return nameMatch || codeMatch;
      });
    }
    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }
    
    return filtered.slice(0, parseInt(limit)).map(p => ({
      _id: p._id,
      code: p.code,
      name: p.name,
      category: p.category,
      mainImage: p.businessView && p.businessView.mainImages && p.businessView.mainImages[0] ? p.businessView.mainImages[0].url : null,
      price: p.priceInfo
    }));
  }
}

module.exports = new MemoryProductService();
