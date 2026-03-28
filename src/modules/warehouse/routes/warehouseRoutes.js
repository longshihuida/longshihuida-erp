const express = require('express');
const router = express.Router();
const warehouseController = require('../controllers/warehouseController');

// ========== 仓库管理 ==========
router.get('/warehouses', warehouseController.getWarehouses);
router.get('/warehouses/:id', warehouseController.getWarehouseById);
router.post('/warehouses', warehouseController.createWarehouse);

// ========== 库存管理 ==========
router.get('/inventory', warehouseController.getInventory);
router.get('/inventory/:id', warehouseController.getInventoryById);
router.put('/inventory/:id/safety-stock', warehouseController.updateSafetyStock);

// ========== 入库管理 ==========
router.post('/stock-in', warehouseController.createStockIn);
router.get('/stock-in', warehouseController.getStockInRecords);

// ========== 出库管理 ==========
router.post('/stock-out', warehouseController.createStockOut);
router.get('/stock-out', warehouseController.getStockOutRecords);

// ========== 统计 ==========
router.get('/statistics', warehouseController.getStatistics);

module.exports = router;
