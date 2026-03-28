// 客户管理 - 内存存储服务
const generateId = () => 'cust-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

class MemoryCustomerService {
  constructor() {
    this.customers = [];
    this.initSampleData();
  }

  // 初始化示例数据
  initSampleData() {
    const sampleCustomers = [
      {
        _id: 'cust-001',
        name: '某五星级酒店',
        level: 'VIP',
        contact: {
          name: '张经理',
          phone: '13800138001',
          email: 'zhang@hotel.com'
        },
        address: {
          province: '广东省',
          city: '深圳市',
          district: '福田区',
          detail: '某路123号'
        },
        source: '老客户介绍',
        status: '合作中',
        tags: ['酒店', '高端', '长期合作'],
        wecomId: 'wm_xxx_001',
        salesRep: '李四',
        salesRepId: 'user-001',
        transactionInfo: {
          totalAmount: 1560000,
          orderCount: 12,
          avgOrderAmount: 130000,
          firstOrderDate: new Date('2024-01-15'),
          lastOrderDate: new Date('2026-03-01')
        },
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2026-03-01')
      },
      {
        _id: 'cust-002',
        name: '某连锁餐厅',
        level: '普通',
        contact: {
          name: '王老板',
          phone: '13900139002',
          email: 'wang@restaurant.com'
        },
        address: {
          province: '广东省',
          city: '广州市',
          district: '天河区',
          detail: '某商业街45号'
        },
        source: '网络咨询',
        status: '跟进中',
        tags: ['餐厅', '连锁'],
        wecomId: 'wm_xxx_002',
        salesRep: '王五',
        salesRepId: 'user-002',
        transactionInfo: {
          totalAmount: 280000,
          orderCount: 3,
          avgOrderAmount: 93333,
          firstOrderDate: new Date('2025-06-20'),
          lastOrderDate: new Date('2026-02-15')
        },
        createdAt: new Date('2025-06-15'),
        updatedAt: new Date('2026-02-15')
      },
      {
        _id: 'cust-003',
        name: '某商场',
        level: 'VIP',
        contact: {
          name: '李总',
          phone: '13700137003',
          email: 'li@mall.com'
        },
        address: {
          province: '广东省',
          city: '深圳市',
          district: '南山区',
          detail: '某大道88号'
        },
        source: '展会',
        status: '合作中',
        tags: ['商场', '大型项目'],
        wecomId: 'wm_xxx_003',
        salesRep: '李四',
        salesRepId: 'user-001',
        transactionInfo: {
          totalAmount: 580000,
          orderCount: 5,
          avgOrderAmount: 116000,
          firstOrderDate: new Date('2025-03-10'),
          lastOrderDate: new Date('2026-01-20')
        },
        createdAt: new Date('2025-03-05'),
        updatedAt: new Date('2026-01-20')
      }
    ];
    this.customers.push(...sampleCustomers);
    console.log('✅ 客户示例数据已加载:', this.customers.length, '个客户');
  }

  // 创建客户
  async createCustomer(customerData) {
    const customer = {
      _id: generateId(),
      ...customerData,
      status: customerData.status || '新录入',
      transactionInfo: {
        totalAmount: 0,
        orderCount: 0,
        avgOrderAmount: 0,
        firstOrderDate: null,
        lastOrderDate: null
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.customers.push(customer);
    return customer;
  }

  // 获取客户列表
  async getCustomers(query = {}) {
    const { page = 1, limit = 20, level, status, salesRepId, keyword } = query;
    
    let filtered = [...this.customers];
    
    if (level) filtered = filtered.filter(c => c.level === level);
    if (status) filtered = filtered.filter(c => c.status === status);
    if (salesRepId) filtered = filtered.filter(c => c.salesRepId === salesRepId);
    if (keyword) {
      filtered = filtered.filter(c => 
        (c.name && c.name.indexOf(keyword) !== -1) ||
        (c.contact && c.contact.name && c.contact.name.indexOf(keyword) !== -1) ||
        (c.contact && c.contact.phone && c.contact.phone.indexOf(keyword) !== -1)
      );
    }
    
    const total = filtered.length;
    const start = (page - 1) * limit;
    const end = start + parseInt(limit);
    const customers = filtered.slice(start, end);
    
    return {
      customers,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  // 获取客户详情
  async getCustomerById(id) {
    return this.customers.find(c => c._id === id);
  }

  // 更新客户
  async updateCustomer(id, updateData) {
    const index = this.customers.findIndex(c => c._id === id);
    if (index === -1) return null;
    
    this.customers[index] = {
      ...this.customers[index],
      ...updateData,
      updatedAt: new Date()
    };
    return this.customers[index];
  }

  // 删除客户
  async deleteCustomer(id) {
    const index = this.customers.findIndex(c => c._id === id);
    if (index === -1) return null;
    
    this.customers[index].status = '已停用';
    this.customers[index].updatedAt = new Date();
    return this.customers[index];
  }

  // 分配客户
  async assignCustomer(customerId, salesRepId, salesRepName) {
    return await this.updateCustomer(customerId, {
      salesRepId,
      salesRep: salesRepName,
      status: '已分配'
    });
  }

  // 搜索客户
  async searchCustomers(keyword, limit = 10) {
    const filtered = this.customers.filter(c => {
      const nameMatch = c.name && c.name.indexOf(keyword) !== -1;
      const contactMatch = c.contact && c.contact.name && c.contact.name.indexOf(keyword) !== -1;
      const phoneMatch = c.contact && c.contact.phone && c.contact.phone.indexOf(keyword) !== -1;
      return nameMatch || contactMatch || phoneMatch;
    });
    
    return filtered.slice(0, parseInt(limit)).map(c => ({
      _id: c._id,
      name: c.name,
      level: c.level,
      contact: c.contact,
      salesRep: c.salesRep
    }));
  }

  // 获取统计
  async getStatistics(salesRepId) {
    let filtered = this.customers;
    if (salesRepId) {
      filtered = filtered.filter(c => c.salesRepId === salesRepId);
    }
    
    return {
      total: filtered.length,
      vipCount: filtered.filter(c => c.level === 'VIP').length,
      normalCount: filtered.filter(c => c.level === '普通').length,
      newCount: filtered.filter(c => c.status === '新录入').length,
      followingCount: filtered.filter(c => c.status === '跟进中').length,
      cooperatingCount: filtered.filter(c => c.status === '合作中').length
    };
  }
}

module.exports = new MemoryCustomerService();
