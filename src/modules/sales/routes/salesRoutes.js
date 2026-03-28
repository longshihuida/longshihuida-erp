const express = require('express');
const router = express.Router();
const salesController = require('../controllers/salesController');

// 询价
router.post('/inquiries', salesController.createInquiry);
router.get('/inquiries', salesController.getInquiries);
router.put('/inquiries/:id/status', salesController.updateInquiryStatus);

// 报价
router.post('/quotes', salesController.createQuote);
router.get('/quotes', salesController.getQuotes);
router.post('/quotes/:id/approve', salesController.approveQuote);

// 合同
router.post('/contracts', salesController.createContract);
router.get('/contracts', salesController.getContracts);

// 统计
router.get('/statistics', salesController.getStatistics);

// Excel导入导出
router.get('/export/orders', salesController.exportOrders);
router.post('/import/orders', salesController.importOrders);
router.get('/template/orders', salesController.downloadOrderTemplate);

module.exports = router;
