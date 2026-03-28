const warehouseService = require('../services/memoryWarehouseService');

class WarehouseController {
  // ========== 仓库管理 ==========
  
  // 获取仓库列表
  async getWarehouses(req, res) {
    try {
      const warehouses = await warehouseService.getWarehouses();
      res.json({ success: true, data: warehouses });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // 获取仓库详情
  async getWarehouseById(req, res) {
    try {
      const warehouse = await warehouseService.getWarehouseById(req.params.id);
      if (!warehouse) {
        return res.status(404).json({ success: false, message: '仓库不存在' });
      }
      res.json({ success: true, data: warehouse });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // 创建仓库
  async createWarehouse(req, res) {
    try {
      const warehouse = await warehouseService.createWarehouse(req.body);
      res.status(201).json({ success: true, data: warehouse });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // ========== 库存管理 ==========
  
  // 获取库存列表
  async getInventory(req, res) {
    try {
      const result = await warehouseService.getInventory(req.query);
      res.json({ success: true, data: result });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // 获取库存详情
  async getInventoryById(req, res) {
    try {
      const item = await warehouseService.getInventoryById(req.params.id);
      if (!item) {
        return res.status(404).json({ success: false, message: '库存记录不存在' });
      }
      res.json({ success: true, data: item });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // 更新安全库存
  async updateSafetyStock(req, res) {
    try {
      const { safetyStock } = req.body;
      const item = await warehouseService.updateSafetyStock(req.params.id, safetyStock);
      if (!item) {
        return res.status(404).json({ success: false, message: '库存记录不存在' });
      }
      res.json({ success: true, data: item });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // ========== 入库管理 ==========
  
  // 创建入库单
  async createStockIn(req, res) {
    try {
      const record = await warehouseService.createStockIn(req.body);
      res.status(201).json({ success: true, data: record });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // 获取入库记录
  async getStockInRecords(req, res) {
    try {
      const records = await warehouseService.getStockInRecords(req.query);
      res.json({ success: true, data: records });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // ========== 出库管理 ==========
  
  // 创建出库单
  async createStockOut(req, res) {
    try {
      const record = await warehouseService.createStockOut(req.body);
      res.status(201).json({ success: true, data: record });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // 获取出库记录
  async getStockOutRecords(req, res) {
    try {
      const records = await warehouseService.getStockOutRecords(req.query);
      res.json({ success: true, data: records });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
  
  // ========== 统计 ==========
  
  // 获取仓储统计
  async getStatistics(req, res) {
    try {
      const stats = await warehouseService.getStatistics();
      res.json({ success: true, data: stats });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

module.exports = new WarehouseController();
