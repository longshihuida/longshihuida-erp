const Product = require('../models/Product');

class ProductService {
  // 创建产品
  async createProduct(productData) {
    try {
      // 生成产品编码
      const code = await this.generateProductCode(productData.category);
      productData.code = code;
      
      const product = new Product(productData);
      await product.save();
      return product;
    } catch (error) {
      throw error;
    }
  }

  // 生成产品编码
  async generateProductCode(category) {
    const prefixMap = {
      '金属制品': 'JS',
      '木质制品': 'MZ',
      '海鲜池': 'HXC'
    };
    const prefix = prefixMap[category] || 'CP';
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const count = await Product.countDocuments({ 
      code: { $regex: `^${prefix}${date}` }
    });
    return `${prefix}${date}${String(count + 1).padStart(4, '0')}`;
  }

  // 获取产品列表
  async getProducts(query = {}) {
    const { 
      page = 1, 
      limit = 20, 
      category, 
      subCategory, 
      type, 
      status,
      keyword 
    } = query;
    
    const filter = {};
    if (category) filter.category = category;
    if (subCategory) filter.subCategory = subCategory;
    if (type) filter.type = type;
    if (status) filter.status = status;
    if (keyword) {
      filter.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { code: { $regex: keyword, $options: 'i' } }
      ];
    }
    
    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
      
    const total = await Product.countDocuments(filter);
    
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
    return await Product.findById(id);
  }

  // 获取业务端视图
  async getBusinessView(id) {
    const product = await Product.findById(id).select([
      'code',
      'name',
      'category',
      'subCategory',
      'type',
      'businessView',
      'priceInfo'
    ]);
    return product;
  }

  // 获取车间端视图
  async getWorkshopView(id) {
    const product = await Product.findById(id).select([
      'code',
      'name',
      'category',
      'workshopView',
      'attributes'
    ]);
    return product;
  }

  // 获取发货端视图
  async getShippingView(id) {
    const product = await Product.findById(id).select([
      'code',
      'name',
      'category',
      'shippingView'
    ]);
    return product;
  }

  // 更新产品
  async updateProduct(id, updateData) {
    updateData.updatedAt = Date.now();
    return await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
  }

  // 删除产品（软删除）
  async deleteProduct(id) {
    return await Product.findByIdAndUpdate(
      id,
      { status: '已停用', updatedAt: Date.now() },
      { new: true }
    );
  }

  // 提交非标审批
  async submitCustomApproval(id, approvalData) {
    return await Product.findByIdAndUpdate(
      id,
      {
        type: '非标产品',
        'customApproval.isCustom': true,
        'customApproval.status': '待审批',
        ...approvalData,
        updatedAt: Date.now()
      },
      { new: true }
    );
  }

  // 审批非标产品
  async approveCustom(id, approvalResult) {
    const { status, finalPrice, approver, remark } = approvalResult;
    
    const updateData = {
      'customApproval.status': status,
      'customApproval.approver': approver,
      'customApproval.approveTime': Date.now(),
      'customApproval.remark': remark,
      updatedAt: Date.now()
    };
    
    if (status === '已通过') {
      updateData.type = '历史非标';
      updateData.status = '已发布';
      if (finalPrice) {
        updateData['customApproval.finalPrice'] = finalPrice;
        updateData['priceInfo.minPrice'] = finalPrice;
        updateData['priceInfo.maxPrice'] = finalPrice;
      }
    }
    
    return await Product.findByIdAndUpdate(id, updateData, { new: true });
  }

  // 获取分类列表
  async getCategories() {
    const categories = await Product.distinct('category');
    const result = {};
    
    for (const category of categories) {
      const subCategories = await Product.distinct('subCategory', { category });
      result[category] = subCategories;
    }
    
    return result;
  }

  // 搜索产品（用于报价时快速查找）
  async searchProducts(keyword, category, limit = 10) {
    const filter = {
      status: '已发布',
      $or: [
        { name: { $regex: keyword, $options: 'i' } },
        { code: { $regex: keyword, $options: 'i' } }
      ]
    };
    
    if (category) filter.category = category;
    
    return await Product.find(filter)
      .select(['code', 'name', 'category', 'businessView.mainImages', 'priceInfo'])
      .limit(parseInt(limit));
  }
}

module.exports = new ProductService();
