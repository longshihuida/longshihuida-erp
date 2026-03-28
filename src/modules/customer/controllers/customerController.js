const customerService = require('../services/memoryCustomerService');

class CustomerController {
  // 创建客户
  async create(req, res) {
    try {
      const customer = await customerService.createCustomer(req.body);
      res.status(201).json({
        success: true,
        data: customer
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 获取客户列表
  async list(req, res) {
    try {
      const result = await customerService.getCustomers(req.query);
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 获取客户详情
  async detail(req, res) {
    try {
      const customer = await customerService.getCustomerById(req.params.id);
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: '客户不存在'
        });
      }
      res.json({
        success: true,
        data: customer
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 更新客户
  async update(req, res) {
    try {
      const customer = await customerService.updateCustomer(req.params.id, req.body);
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: '客户不存在'
        });
      }
      res.json({
        success: true,
        data: customer
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 删除客户
  async delete(req, res) {
    try {
      const customer = await customerService.deleteCustomer(req.params.id);
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: '客户不存在'
        });
      }
      res.json({
        success: true,
        message: '客户已停用'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 分配客户
  async assign(req, res) {
    try {
      const { salesRepId, salesRepName } = req.body;
      const customer = await customerService.assignCustomer(
        req.params.id,
        salesRepId,
        salesRepName
      );
      if (!customer) {
        return res.status(404).json({
          success: false,
          message: '客户不存在'
        });
      }
      res.json({
        success: true,
        data: customer
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 搜索客户
  async search(req, res) {
    try {
      const { keyword, limit } = req.query;
      const customers = await customerService.searchCustomers(keyword, limit);
      res.json({
        success: true,
        data: customers
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 获取统计
  async statistics(req, res) {
    try {
      const { salesRepId } = req.query;
      const stats = await customerService.getStatistics(salesRepId);
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new CustomerController();
