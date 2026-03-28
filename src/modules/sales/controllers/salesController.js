const salesService = require('../services/memorySalesService');
const ExcelHelper = require('../../../utils/excelHelper');

class SalesController {
  // ========== 询价 ==========
  async createInquiry(req, res) {
    try {
      const inquiry = await salesService.createInquiry(req.body);
      res.status(201).json({ success: true, data: inquiry });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async getInquiries(req, res) {
    try {
      const inquiries = await salesService.getInquiries(req.query);
      res.json({ success: true, data: inquiries });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async updateInquiryStatus(req, res) {
    try {
      const { status } = req.body;
      const inquiry = await salesService.updateInquiryStatus(req.params.id, status);
      if (!inquiry) return res.status(404).json({ success: false, message: '询价单不存在' });
      res.json({ success: true, data: inquiry });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 报价 ==========
  async createQuote(req, res) {
    try {
      const quote = await salesService.createQuote(req.body);
      res.status(201).json({ success: true, data: quote });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async getQuotes(req, res) {
    try {
      const quotes = await salesService.getQuotes(req.query);
      res.json({ success: true, data: quotes });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async approveQuote(req, res) {
    try {
      const { approved, finalPrice } = req.body;
      const quote = await salesService.approveQuote(req.params.id, approved, finalPrice);
      if (!quote) return res.status(404).json({ success: false, message: '报价单不存在' });
      res.json({ success: true, data: quote });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 合同 ==========
  async createContract(req, res) {
    try {
      const contract = await salesService.createContract(req.body);
      res.status(201).json({ success: true, data: contract });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async getContracts(req, res) {
    try {
      const contracts = await salesService.getContracts(req.query);
      res.json({ success: true, data: contracts });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 统计 ==========
  async getStatistics(req, res) {
    try {
      const stats = await salesService.getStatistics();
      res.json({ success: true, data: stats });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== Excel导入导出 ==========
  
  // 导出订单
  async exportOrders(req, res) {
    try {
      const inquiries = await salesService.getInquiries();
      const data = inquiries.map(i => ({
        '询价编号': i.inquiryNo,
        '客户名称': i.customerName,
        '产品类型': i.productType,
        '客户等级': i.customerLevel,
        '状态': i.status,
        '销售代表': i.salesRep,
        '创建日期': i.createdAt ? new Date(i.createdAt).toLocaleDateString() : '-'
      }));
      
      const buffer = ExcelHelper.exportToExcel(data, '订单列表');
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=orders.xlsx');
      res.send(buffer);
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 导入订单
  async importOrders(req, res) {
    try {
      if (!req.files || !req.files.file) {
        return res.status(400).json({ success: false, message: '请上传Excel文件' });
      }
      
      const data = ExcelHelper.importFromExcel(req.files.file.data);
      const results = [];
      
      for (const row of data) {
        try {
          const inquiry = await salesService.createInquiry({
            customerName: row['客户名称'],
            productType: row['产品类型'],
            customerLevel: row['客户等级'] || '普通',
            salesRep: row['销售代表'] || '系统导入'
          });
          results.push({ success: true, data: inquiry });
        } catch (e) {
          results.push({ success: false, error: e.message, row });
        }
      }
      
      res.json({ success: true, data: results });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 下载订单模板
  async downloadOrderTemplate(req, res) {
    try {
      const buffer = ExcelHelper.generateOrderTemplate();
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=order_template.xlsx');
      res.send(buffer);
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

module.exports = new SalesController();
