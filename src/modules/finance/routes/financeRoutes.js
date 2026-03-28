const express = require('express');
const router = express.Router();
const financeController = require('../controllers/financeController');

// ========== 应收账款 ==========
router.get('/receivables', financeController.getReceivables);
router.get('/receivables/:id', financeController.getReceivableById);
router.post('/receivables', financeController.createReceivable);

// ========== 收款管理 ==========
router.get('/payments', financeController.getPayments);
router.post('/payments', financeController.createPayment);

// ========== 销售提成 ==========
router.get('/commissions', financeController.getCommissions);
router.post('/commissions', financeController.createCommission);
router.post('/commissions/:id/settle', financeController.settleCommission);

// ========== 统计报表 ==========
router.get('/statistics', financeController.getStatistics);
router.get('/reports', financeController.getFinancialReport);

module.exports = router;
