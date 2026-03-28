const productionService = require('../services/memoryProductionService');
const ExcelHelper = require('../../../utils/excelHelper');

class ProductionController {
  // 创建生产订单
  async createOrder(req, res) {
    try {
      const order = await productionService.createOrder(req.body);
      res.status(201).json({ success: true, data: order });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 获取生产订单列表
  async listOrders(req, res) {
    try {
      const result = await productionService.getOrders(req.query);
      res.json({ success: true, data: result });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 获取订单详情
  async getOrder(req, res) {
    try {
      const order = await productionService.getOrderById(req.params.id);
      if (!order) {
        return res.status(404).json({ success: false, message: '订单不存在' });
      }
      res.json({ success: true, data: order });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 更新订单状态
  async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const order = await productionService.updateOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ success: false, message: '订单不存在' });
      }
      res.json({ success: true, data: order });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 拆分工单
  async splitWorkOrder(req, res) {
    try {
      const { workshops } = req.body;
      const order = await productionService.splitWorkOrder(req.params.id, workshops);
      if (!order) {
        return res.status(404).json({ success: false, message: '订单不存在' });
      }
      res.json({ success: true, data: order });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 获取车间工单
  async getWorkOrders(req, res) {
    try {
      const { workshop } = req.query;
      const workOrders = await productionService.getWorkOrders(workshop);
      res.json({ success: true, data: workOrders });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 更新工单进度
  async updateProgress(req, res) {
    try {
      const { progress } = req.body;
      const workOrder = await productionService.updateWorkOrderProgress(req.params.id, progress);
      if (!workOrder) {
        return res.status(404).json({ success: false, message: '工单不存在' });
      }
      res.json({ success: true, data: workOrder });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 获取统计
  async getStatistics(req, res) {
    try {
      const stats = await productionService.getStatistics();
      res.json({ success: true, data: stats });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== Excel导入导出 ==========

  // 导出生产订单
  async exportOrders(req, res) {
    try {
      const result = await productionService.getOrders();
      const orders = result.orders || [];
      const data = orders.map(o => ({
        '订单编号': o.orderNo,
        '客户名称': o.customerName,
        '产品名称': o.productName,
        '数量': o.quantity,
        '优先级': o.priority,
        '交付日期': o.deliveryDate ? new Date(o.deliveryDate).toLocaleDateString() : '-',
        '状态': o.status,
        '特殊要求': o.specialRequirements || '-'
      }));
      
      const buffer = ExcelHelper.exportToExcel(data, '生产订单列表');
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=production_orders.xlsx');
      res.send(buffer);
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 导入生产订单
  async importOrders(req, res) {
    try {
      if (!req.files || !req.files.file) {
        return res.status(400).json({ success: false, message: '请上传Excel文件' });
      }
      
      const data = ExcelHelper.importFromExcel(req.files.file.data);
      const results = [];
      
      for (const row of data) {
        try {
          const order = await productionService.createOrder({
            customerName: row['客户名称'],
            productName: row['产品名称'],
            quantity: parseInt(row['数量']) || 1,
            priority: row['优先级'] || '普通',
            deliveryDate: row['交付日期'],
            specialRequirements: row['特殊要求']
          });
          results.push({ success: true, data: order });
        } catch (e) {
          results.push({ success: false, error: e.message, row });
        }
      }
      
      res.json({ success: true, data: results });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 下载生产订单模板
  async downloadOrderTemplate(req, res) {
    try {
      const buffer = ExcelHelper.generateProductionOrderTemplate();
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=production_order_template.xlsx');
      res.send(buffer);
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

module.exports = new ProductionController();
