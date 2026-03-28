const financeService = require('../services/memoryFinanceService');

class FinanceController {
  // ========== 应收账款 ==========
  
  async getReceivables(req, res) {
    try {
      const receivables = await financeService.getReceivables(req.query);
      res.json({ success: true, data: receivables });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async getReceivableById(req, res) {
    try {
      const receivable = await financeService.getReceivableById(req.params.id);
      if (!receivable) {
        return res.status(404).json({ success: false, message: '应收账款不存在' });
      }
      res.json({ success: true, data: receivable });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async createReceivable(req, res) {
    try {
      const receivable = await financeService.createReceivable(req.body);
      res.status(201).json({ success: true, data: receivable });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 收款管理 ==========
  
  async getPayments(req, res) {
    try {
      const payments = await financeService.getPayments(req.query);
      res.json({ success: true, data: payments });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async createPayment(req, res) {
    try {
      const payment = await financeService.createPayment(req.body);
      res.status(201).json({ success: true, data: payment });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 销售提成 ==========
  
  async getCommissions(req, res) {
    try {
      const commissions = await financeService.getCommissions(req.query);
      res.json({ success: true, data: commissions });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async createCommission(req, res) {
    try {
      const commission = await financeService.createCommission(req.body);
      res.status(201).json({ success: true, data: commission });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async settleCommission(req, res) {
    try {
      const commission = await financeService.settleCommission(req.params.id);
      if (!commission) {
        return res.status(404).json({ success: false, message: '提成记录不存在' });
      }
      res.json({ success: true, data: commission });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 统计报表 ==========
  
  async getStatistics(req, res) {
    try {
      const stats = await financeService.getStatistics();
      res.json({ success: true, data: stats });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async getFinancialReport(req, res) {
    try {
      const report = await financeService.getFinancialReport(req.query);
      if (!report) {
        return res.status(400).json({ success: false, message: '报表类型不支持' });
      }
      res.json({ success: true, data: report });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

module.exports = new FinanceController();
