// 生产管理 - 内存存储服务
const generateId = () => 'prod-order-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

class MemoryProductionService {
  constructor() {
    this.orders = [];
    this.workOrders = [];
    this.initSampleData();
  }

  // 初始化示例数据
  initSampleData() {
    const sampleOrders = [
      {
        _id: 'order-001',
        orderNo: 'SO202603230001',
        customerId: 'cust-001',
        customerName: '某五星级酒店',
        productId: 'prod-001',
        productName: '不锈钢展示柜-标准款',
        quantity: 3,
        priority: '加急',
        status: '生产中',
        deliveryDate: new Date('2026-04-15'),
        createdAt: new Date('2026-03-23'),
        workOrders: [
          { workshop: '金属车间', status: '进行中', progress: 60 },
          { workshop: '木质车间', status: '待开始', progress: 0 }
        ]
      },
      {
        _id: 'order-002',
        orderNo: 'SO202603230002',
        customerId: 'cust-002',
        customerName: '某连锁餐厅',
        productId: 'prod-002',
        productName: '木质收银台-标准款',
        quantity: 2,
        priority: '普通',
        status: '待排产',
        deliveryDate: new Date('2026-04-20'),
        createdAt: new Date('2026-03-23'),
        workOrders: []
      },
      {
        _id: 'order-003',
        orderNo: 'SO202603230003',
        customerId: 'cust-003',
        customerName: '某商场',
        productId: 'prod-003',
        productName: '海鲜池-单层标准款',
        quantity: 1,
        priority: 'VIP优先',
        status: '生产中',
        deliveryDate: new Date('2026-04-10'),
        createdAt: new Date('2026-03-22'),
        workOrders: [
          { workshop: '海鲜池车间', status: '进行中', progress: 80 }
        ]
      }
    ];
    this.orders.push(...sampleOrders);
    console.log('✅ 生产订单示例数据已加载:', this.orders.length, '个订单');
  }

  // 创建生产订单
  async createOrder(orderData) {
    const orderNo = 'SO' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + 
                   String(this.orders.length + 1).padStart(4, '0');
    
    const order = {
      _id: generateId(),
      orderNo,
      ...orderData,
      status: '待排产',
      workOrders: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.orders.push(order);
    return order;
  }

  // 获取生产订单列表
  async getOrders(query = {}) {
    const { page = 1, limit = 20, status, priority, customerId } = query;
    
    let filtered = [...this.orders];
    if (status) filtered = filtered.filter(o => o.status === status);
    if (priority) filtered = filtered.filter(o => o.priority === priority);
    if (customerId) filtered = filtered.filter(o => o.customerId === customerId);
    
    const total = filtered.length;
    const start = (page - 1) * limit;
    const end = start + parseInt(limit);
    
    return {
      orders: filtered.slice(start, end),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }

  // 获取订单详情
  async getOrderById(id) {
    return this.orders.find(o => o._id === id);
  }

  // 更新订单状态
  async updateOrderStatus(id, status) {
    const order = await this.getOrderById(id);
    if (!order) return null;
    order.status = status;
    order.updatedAt = new Date();
    return order;
  }

  // 拆分工单
  async splitWorkOrder(orderId, workshops) {
    const order = await this.getOrderById(orderId);
    if (!order) return null;
    
    const workOrders = workshops.map((workshop, index) => ({
      _id: generateId(),
      orderId,
      workshop,
      seq: index + 1,
      status: '待开始',
      progress: 0,
      createdAt: new Date()
    }));
    
    order.workOrders = workOrders;
    order.status = '生产中';
    order.updatedAt = new Date();
    
    this.workOrders.push(...workOrders);
    return order;
  }

  // 获取车间工单
  async getWorkOrders(workshop) {
    let filtered = this.workOrders;
    if (workshop) filtered = filtered.filter(w => w.workshop === workshop);
    return filtered;
  }

  // 更新工单进度
  async updateWorkOrderProgress(workOrderId, progress) {
    const workOrder = this.workOrders.find(w => w._id === workOrderId);
    if (!workOrder) return null;
    
    workOrder.progress = progress;
    workOrder.status = progress >= 100 ? '已完成' : '进行中';
    workOrder.updatedAt = new Date();
    
    // 更新订单总进度
    const order = await this.getOrderById(workOrder.orderId);
    if (order && order.workOrders) {
      const totalProgress = order.workOrders.reduce((sum, w) => sum + w.progress, 0);
      order.overallProgress = Math.round(totalProgress / order.workOrders.length);
    }
    
    return workOrder;
  }

  // 获取生产统计
  async getStatistics() {
    return {
      total: this.orders.length,
      pending: this.orders.filter(o => o.status === '待排产').length,
      producing: this.orders.filter(o => o.status === '生产中').length,
      completed: this.orders.filter(o => o.status === '已完成').length,
      urgent: this.orders.filter(o => o.priority === '加急' || o.priority === 'VIP优先').length
    };
  }
}

module.exports = new MemoryProductionService();
