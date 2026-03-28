// 销售管理 - 内存存储服务
const generateId = () => 'sale-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

class MemorySalesService {
  constructor() {
    this.inquiries = [];    // 询价单
    this.quotes = [];       // 报价单
    this.contracts = [];    // 合同
    this.initSampleData();
  }

  // 初始化示例数据
  initSampleData() {
    // 询价单示例
    const sampleInquiries = [
      {
        _id: 'inq-001',
        inquiryNo: 'XQ202603230001',
        customerId: 'cust-001',
        customerName: '某五星级酒店',
        productType: '金属制品',
        requirements: {
          style: '现代简约',
          size: { length: 1500, width: 800, height: 2000 },
          quantity: 3,
          special: '内置LED灯带，香槟金色',
          urgency: '加急'
        },
        customerLevel: 'VIP',
        status: '待设计',
        salesRep: '李四',
        createdAt: new Date('2026-03-23'),
        updatedAt: new Date('2026-03-23')
      },
      {
        _id: 'inq-002',
        inquiryNo: 'XQ202603230002',
        customerId: 'cust-002',
        customerName: '某连锁餐厅',
        productType: '木质制品',
        requirements: {
          style: '中式',
          size: { length: 1200, width: 600, height: 1000 },
          quantity: 2,
          special: '红木材质',
          urgency: '普通'
        },
        customerLevel: '普通',
        status: '设计中',
        salesRep: '王五',
        createdAt: new Date('2026-03-22'),
        updatedAt: new Date('2026-03-23')
      }
    ];
    this.inquiries.push(...sampleInquiries);

    // 报价单示例
    const sampleQuotes = [
      {
        _id: 'quote-001',
        quoteNo: 'BJ202603230001',
        inquiryId: 'inq-001',
        customerId: 'cust-001',
        customerName: '某五星级酒店',
        items: [
          {
            productId: 'prod-001',
            productName: '不锈钢展示柜-定制款',
            quantity: 3,
            unitPrice: 7500,
            amount: 22500
          }
        ],
        totalAmount: 22500,
        deliveryDays: 30,
        paymentTerms: '预付30%，发货50%，验收20%',
        validUntil: new Date('2026-04-23'),
        status: '待审批',
        salesRep: '李四',
        createdAt: new Date('2026-03-23')
      }
    ];
    this.quotes.push(...sampleQuotes);

    // 合同示例
    const sampleContracts = [
      {
        _id: 'contract-001',
        contractNo: 'HT202603220001',
        quoteId: 'quote-001',
        customerId: 'cust-003',
        customerName: '某商场',
        items: [
          {
            productId: 'prod-003',
            productName: '海鲜池-单层标准款',
            quantity: 2,
            unitPrice: 12000,
            amount: 24000
          }
        ],
        totalAmount: 24000,
        paymentSchedule: [
          { phase: '预付款', percentage: 30, amount: 7200, dueDate: new Date('2026-03-25') },
          { phase: '发货款', percentage: 50, amount: 12000, dueDate: new Date('2026-04-15') },
          { phase: '验收款', percentage: 20, amount: 4800, dueDate: new Date('2026-04-30') }
        ],
        deliveryDate: new Date('2026-04-15'),
        status: '执行中',
        salesRep: '李四',
        createdAt: new Date('2026-03-22')
      }
    ];
    this.contracts.push(...sampleContracts);

    console.log('✅ 销售管理示例数据已加载:', this.inquiries.length, '个询价,', this.quotes.length, '个报价,', this.contracts.length, '个合同');
  }

  // ========== 询价管理 ==========
  async createInquiry(data) {
    const inquiryNo = 'XQ' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + 
                      String(this.inquiries.length + 1).padStart(4, '0');
    const inquiry = {
      _id: generateId(),
      inquiryNo,
      ...data,
      status: '待设计',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.inquiries.push(inquiry);
    return inquiry;
  }

  async getInquiries(query = {}) {
    const { status, salesRep, customerId } = query;
    let filtered = [...this.inquiries];
    if (status) filtered = filtered.filter(i => i.status === status);
    if (salesRep) filtered = filtered.filter(i => i.salesRep === salesRep);
    if (customerId) filtered = filtered.filter(i => i.customerId === customerId);
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  async updateInquiryStatus(id, status) {
    const inquiry = this.inquiries.find(i => i._id === id);
    if (!inquiry) return null;
    inquiry.status = status;
    inquiry.updatedAt = new Date();
    return inquiry;
  }

  // ========== 报价管理 ==========
  async createQuote(data) {
    const quoteNo = 'BJ' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + 
                    String(this.quotes.length + 1).padStart(4, '0');
    const totalAmount = data.items.reduce((sum, item) => sum + item.amount, 0);
    const quote = {
      _id: generateId(),
      quoteNo,
      ...data,
      totalAmount,
      status: data.type === '非标产品' ? '待审批' : '待发送',
      createdAt: new Date()
    };
    this.quotes.push(quote);
    return quote;
  }

  async getQuotes(query = {}) {
    const { status, salesRep } = query;
    let filtered = [...this.quotes];
    if (status) filtered = filtered.filter(q => q.status === status);
    if (salesRep) filtered = filtered.filter(q => q.salesRep === salesRep);
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  async approveQuote(id, approved, finalPrice) {
    const quote = this.quotes.find(q => q._id === id);
    if (!quote) return null;
    quote.status = approved ? '已通过' : '已拒绝';
    if (finalPrice) quote.finalPrice = finalPrice;
    quote.updatedAt = new Date();
    return quote;
  }

  // ========== 合同管理 ==========
  async createContract(data) {
    const contractNo = 'HT' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + 
                       String(this.contracts.length + 1).padStart(4, '0');
    const contract = {
      _id: generateId(),
      contractNo,
      ...data,
      status: '执行中',
      createdAt: new Date()
    };
    this.contracts.push(contract);
    return contract;
  }

  async getContracts(query = {}) {
    const { status, salesRep } = query;
    let filtered = [...this.contracts];
    if (status) filtered = filtered.filter(c => c.status === status);
    if (salesRep) filtered = filtered.filter(c => c.salesRep === salesRep);
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  // ========== 统计 ==========
  async getStatistics() {
    return {
      inquiries: {
        total: this.inquiries.length,
        pendingDesign: this.inquiries.filter(i => i.status === '待设计').length,
        designing: this.inquiries.filter(i => i.status === '设计中').length
      },
      quotes: {
        total: this.quotes.length,
        pendingApproval: this.quotes.filter(q => q.status === '待审批').length,
        approved: this.quotes.filter(q => q.status === '已通过').length
      },
      contracts: {
        total: this.contracts.length,
        executing: this.contracts.filter(c => c.status === '执行中').length,
        completed: this.contracts.filter(c => c.status === '已完成').length,
        totalAmount: this.contracts.reduce((sum, c) => sum + c.totalAmount, 0)
      }
    };
  }
}

module.exports = new MemorySalesService();
