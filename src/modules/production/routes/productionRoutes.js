const express = require('express');
const router = express.Router();
const productionController = require('../controllers/productionController');

// 生产订单
router.post('/orders', productionController.createOrder);
router.get('/orders', productionController.listOrders);
router.get('/orders/statistics', productionController.getStatistics);
router.get('/orders/:id', productionController.getOrder);
router.put('/orders/:id/status', productionController.updateStatus);
router.post('/orders/:id/split', productionController.splitWorkOrder);

// 车间工单
router.get('/workorders', productionController.getWorkOrders);
router.put('/workorders/:id/progress', productionController.updateProgress);

// Excel导入导出
router.get('/export/orders', productionController.exportOrders);
router.post('/import/orders', productionController.importOrders);
router.get('/template/orders', productionController.downloadOrderTemplate);

module.exports = router;
