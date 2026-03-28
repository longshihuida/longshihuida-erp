// 仓储管理服务 - 内存存储版本
class MemoryWarehouseService {
  constructor() {
    // 仓库数据
    this.warehouses = [
      { _id: 'wh001', code: 'MAIN', name: '主仓库', location: '厂区A', manager: '张经理', status: 'active', createdAt: Date.now() },
      { _id: 'wh002', code: 'METAL', name: '金属原料仓', location: '厂区B', manager: '李主管', status: 'active', createdAt: Date.now() },
      { _id: 'wh003', code: 'WOOD', name: '木质原料仓', location: '厂区C', manager: '王主管', status: 'active', createdAt: Date.now() }
    ];
    
    // 库存数据
    this.inventory = [];
    
    // 入库记录
    this.stockInRecords = [];
    
    // 出库记录
    this.stockOutRecords = [];
    
    // 初始化一些示例库存数据
    this.initSampleData();
  }
  
  // 初始化示例数据
  initSampleData() {
    const sampleProducts = [
      { productId: 'P001', productName: '不锈钢板材', category: '金属原料', unit: '张', warehouseId: 'wh002' },
      { productId: 'P002', productName: '实木板', category: '木质原料', unit: '块', warehouseId: 'wh003' },
      { productId: 'P003', productName: '海鲜池成品', category: '成品', unit: '套', warehouseId: 'wh001' }
    ];
    
    sampleProducts.forEach((p, index) => {
      this.inventory.push({
        _id: `inv${index + 1}`,
        ...p,
        quantity: 100 + index * 50,
        safetyStock: 20,
        lastUpdated: Date.now()
      });
    });
  }
  
  // ========== 仓库管理 ==========
  
  // 获取所有仓库
  async getWarehouses() {
    return this.warehouses.filter(w => w.status === 'active');
  }
  
  // 获取仓库详情
  async getWarehouseById(id) {
    return this.warehouses.find(w => w._id === id);
  }
  
  // 创建仓库
  async createWarehouse(data) {
    const warehouse = {
      _id: `wh${Date.now()}`,
      ...data,
      status: 'active',
      createdAt: Date.now()
    };
    this.warehouses.push(warehouse);
    return warehouse;
  }
  
  // ========== 库存管理 ==========
  
  // 获取库存列表
  async getInventory(query = {}) {
    let result = [...this.inventory];
    
    if (query.warehouseId) {
      result = result.filter(i => i.warehouseId === query.warehouseId);
    }
    if (query.category) {
      result = result.filter(i => i.category === query.category);
    }
    if (query.keyword) {
      const keyword = query.keyword.toLowerCase();
      result = result.filter(i => 
        i.productName.toLowerCase().includes(keyword) ||
        i.productId.toLowerCase().includes(keyword)
      );
    }
    
    // 添加仓库名称
    result = result.map(item => {
      const warehouse = this.warehouses.find(w => w._id === item.warehouseId);
      return {
        ...item,
        warehouseName: warehouse ? warehouse.name : '未知仓库'
      };
    });
    
    return {
      inventory: result,
      total: result.length,
      lowStock: result.filter(i => i.quantity <= i.safetyStock).length
    };
  }
  
  // 获取库存详情
  async getInventoryById(id) {
    const item = this.inventory.find(i => i._id === id);
    if (item) {
      const warehouse = this.warehouses.find(w => w._id === item.warehouseId);
      return { ...item, warehouseName: warehouse ? warehouse.name : '未知仓库' };
    }
    return null;
  }
  
  // 更新安全库存
  async updateSafetyStock(id, safetyStock) {
    const item = this.inventory.find(i => i._id === id);
    if (item) {
      item.safetyStock = safetyStock;
      item.lastUpdated = Date.now();
      return item;
    }
    return null;
  }
  
  // ========== 入库管理 ==========
  
  // 创建入库单
  async createStockIn(data) {
    const record = {
      _id: `in${Date.now()}`,
      type: data.type, // purchase: 采购入库, production: 生产入库, return: 退货入库
      typeName: this.getStockInTypeName(data.type),
      productId: data.productId,
      productName: data.productName,
      quantity: data.quantity,
      warehouseId: data.warehouseId,
      warehouseName: data.warehouseName,
      supplier: data.supplier || '',
      orderNo: data.orderNo || '',
      remark: data.remark || '',
      operator: data.operator || '系统',
      status: 'completed',
      createdAt: Date.now()
    };
    
    this.stockInRecords.push(record);
    
    // 更新库存
    await this.updateInventoryQuantity(data.productId, data.warehouseId, data.quantity, 'in');
    
    return record;
  }
  
  // 获取入库记录
  async getStockInRecords(query = {}) {
    let result = [...this.stockInRecords];
    
    if (query.type) {
      result = result.filter(r => r.type === query.type);
    }
    if (query.warehouseId) {
      result = result.filter(r => r.warehouseId === query.warehouseId);
    }
    if (query.startDate && query.endDate) {
      result = result.filter(r => r.createdAt >= parseInt(query.startDate) && r.createdAt <= parseInt(query.endDate));
    }
    
    return result.sort((a, b) => b.createdAt - a.createdAt);
  }
  
  // ========== 出库管理 ==========
  
  // 创建出库单
  async createStockOut(data) {
    // 检查库存是否足够
    const invItem = this.inventory.find(i => 
      i.productId === data.productId && i.warehouseId === data.warehouseId
    );
    
    if (!invItem || invItem.quantity < data.quantity) {
      throw new Error('库存不足');
    }
    
    const record = {
      _id: `out${Date.now()}`,
      type: data.type, // sales: 销售出库, production: 生产领料, transfer: 调拨出库
      typeName: this.getStockOutTypeName(data.type),
      productId: data.productId,
      productName: data.productName,
      quantity: data.quantity,
      warehouseId: data.warehouseId,
      warehouseName: data.warehouseName,
      customer: data.customer || '',
      orderNo: data.orderNo || '',
      targetWarehouse: data.targetWarehouse || '',
      remark: data.remark || '',
      operator: data.operator || '系统',
      status: 'completed',
      createdAt: Date.now()
    };
    
    this.stockOutRecords.push(record);
    
    // 更新库存
    await this.updateInventoryQuantity(data.productId, data.warehouseId, -data.quantity, 'out');
    
    return record;
  }
  
  // 获取出库记录
  async getStockOutRecords(query = {}) {
    let result = [...this.stockOutRecords];
    
    if (query.type) {
      result = result.filter(r => r.type === query.type);
    }
    if (query.warehouseId) {
      result = result.filter(r => r.warehouseId === query.warehouseId);
    }
    if (query.startDate && query.endDate) {
      result = result.filter(r => r.createdAt >= parseInt(query.startDate) && r.createdAt <= parseInt(query.endDate));
    }
    
    return result.sort((a, b) => b.createdAt - a.createdAt);
  }
  
  // ========== 辅助方法 ==========
  
  // 更新库存数量
  async updateInventoryQuantity(productId, warehouseId, quantity, type) {
    let item = this.inventory.find(i => 
      i.productId === productId && i.warehouseId === warehouseId
    );
    
    if (item) {
      item.quantity += quantity;
      item.lastUpdated = Date.now();
    } else if (type === 'in') {
      // 新库存项
      this.inventory.push({
        _id: `inv${Date.now()}`,
        productId,
        productName: '未知产品',
        category: '未分类',
        unit: '件',
        warehouseId,
        quantity: quantity,
        safetyStock: 0,
        lastUpdated: Date.now()
      });
    }
  }
  
  // 获取入库类型名称
  getStockInTypeName(type) {
    const names = {
      purchase: '采购入库',
      production: '生产入库',
      return: '退货入库'
    };
    return names[type] || type;
  }
  
  // 获取出库类型名称
  getStockOutTypeName(type) {
    const names = {
      sales: '销售出库',
      production: '生产领料',
      transfer: '调拨出库'
    };
    return names[type] || type;
  }
  
  // 获取统计
  async getStatistics() {
    const totalProducts = this.inventory.length;
    const totalQuantity = this.inventory.reduce((sum, i) => sum + i.quantity, 0);
    const lowStockCount = this.inventory.filter(i => i.quantity <= i.safetyStock).length;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStart = today.getTime();
    
    const todayIn = this.stockInRecords.filter(r => r.createdAt >= todayStart).length;
    const todayOut = this.stockOutRecords.filter(r => r.createdAt >= todayStart).length;
    
    return {
      totalProducts,
      totalQuantity,
      lowStockCount,
      todayIn,
      todayOut,
      totalIn: this.stockInRecords.length,
      totalOut: this.stockOutRecords.length
    };
  }
}

module.exports = new MemoryWarehouseService();