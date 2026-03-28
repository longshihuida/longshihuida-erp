// 财务管理服务 - 内存存储版本
const generateId = () => 'finance-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

class MemoryFinanceService {
  constructor() {
    this.receivables = [];
    this.payments = [];
    this.commissions = [];
    this.initSampleData();
  }

  initSampleData() {
    // 应收账款示例
    this.receivables.push({
      _id: 'rec-001',
      contractId: 'contract-001',
      contractNo: 'HT202603220001',
      customerId: 'cust-003',
      customerName: '某商场',
      totalAmount: 24000,
      paymentSchedule: [
        { phase: '预付款', percentage: 30, amount: 7200, dueDate: new Date('2026-03-25'), status: '已收款', paidDate: new Date('2026-03-24') },
        { phase: '发货款', percentage: 50, amount: 12000, dueDate: new Date('2026-04-15'), status: '待收款', paidDate: null },
        { phase: '验收款', percentage: 20, amount: 4800, dueDate: new Date('2026-04-30'), status: '待收款', paidDate: null }
      ],
      receivedAmount: 7200,
      remainingAmount: 16800,
      status: '部分收款',
      createdAt: new Date('2026-03-22')
    });

    // 收款记录示例
    this.payments.push({
      _id: 'pay-001',
      receivableId: 'rec-001',
      contractNo: 'HT202603220001',
      customerName: '某商场',
      phase: '预付款',
      amount: 7200,
      paymentMethod: '银行转账',
      paymentDate: new Date('2026-03-24'),
      remark: '按时支付',
      operator: '财务员',
      createdAt: new Date('2026-03-24')
    });

    // 销售提成示例
    this.commissions.push({
      _id: 'comm-001',
      salesRep: '李四',
      contractId: 'contract-001',
      contractNo: 'HT202603220001',
      customerName: '某商场',
      contractAmount: 24000,
      commissionRate: 0.03,
      commissionAmount: 720,
      status: '待结算',
      createdAt: new Date('2026-03-22')
    });

    console.log('✅ 财务示例数据已加载');
  }

  // 应收账款
  async getReceivables(query = {}) {
    const { status, customerId } = query;
    let filtered = [...this.receivables];
    if (status) filtered = filtered.filter(r => r.status === status);
    if (customerId) filtered = filtered.filter(r => r.customerId === customerId);
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  async getReceivableById(id) {
    return this.receivables.find(r => r._id === id);
  }

  async createReceivable(data) {
    const receivable = {
      _id: generateId(),
      ...data,
      receivedAmount: 0,
      remainingAmount: data.totalAmount,
      status: '待收款',
      createdAt: new Date()
    };
    this.receivables.push(receivable);
    return receivable;
  }

  // 收款管理
  async getPayments(query = {}) {
    const { receivableId } = query;
    let filtered = [...this.payments];
    if (receivableId) filtered = filtered.filter(p => p.receivableId === receivableId);
    return filtered.sort((a, b) => b.paymentDate - a.paymentDate);
  }

  async createPayment(data) {
    const payment = {
      _id: generateId(),
      ...data,
      createdAt: new Date()
    };
    this.payments.push(payment);
    return payment;
  }

  // 销售提成
  async getCommissions(query = {}) {
    const { salesRep, status } = query;
    let filtered = [...this.commissions];
    if (salesRep) filtered = filtered.filter(c => c.salesRep === salesRep);
    if (status) filtered = filtered.filter(c => c.status === status);
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  async createCommission(data) {
    const commission = {
      _id: generateId(),
      ...data,
      status: '待结算',
      createdAt: new Date()
    };
    this.commissions.push(commission);
    return commission;
  }

  async settleCommission(id) {
    const commission = this.commissions.find(c => c._id === id);
    if (!commission) return null;
    commission.status = '已结算';
    commission.settledAt = new Date();
    return commission;
  }

  // 统计
  async getStatistics() {
    const totalReceivable = this.receivables.reduce((sum, r) => sum + r.totalAmount, 0);
    const totalReceived = this.receivables.reduce((sum, r) => sum + r.receivedAmount, 0);
    const totalCommission = this.commissions.reduce((sum, c) => sum + c.commissionAmount, 0);
    const pendingCommission = this.commissions.filter(c => c.status === '待结算').reduce((sum, c) => sum + c.commissionAmount, 0);
    
    return {
      totalReceivable,
      totalReceived,
      totalRemaining: totalReceivable - totalReceived,
      totalCommission,
      pendingCommission
    };
  }
}

module.exports = new MemoryFinanceService();
