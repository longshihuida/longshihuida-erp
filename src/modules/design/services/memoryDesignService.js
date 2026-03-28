// 设计管理服务 - 内存存储版本
const generateId = () => 'design-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);

class MemoryDesignService {
  constructor() {
    // 设计亮点库
    this.highlights = [];
    // 产品系列
    this.series = [];
    // 设计图纸
    this.drawings = [];
    // 版本历史
    this.versions = [];
    
    this.initSampleData();
  }

  // 初始化示例数据
  initSampleData() {
    // 设计亮点示例
    const sampleHighlights = [
      {
        _id: 'hl-001',
        name: 'LED灯带系统',
        category: '照明',
        description: '内置高亮LED灯带，支持调光调色',
        features: ['节能环保', '寿命长达50000小时', '多种色温可选'],
        applicableProducts: ['金属展示柜', '玻璃展示柜'],
        images: ['/uploads/designs/led-system.jpg'],
        status: 'active',
        createdAt: new Date('2026-03-20'),
        updatedAt: new Date('2026-03-20')
      },
      {
        _id: 'hl-002',
        name: '智能恒温系统',
        category: '温控',
        description: '精准温控，适用于海鲜池',
        features: ['温度精度±0.5℃', '自动除霜', '故障报警'],
        applicableProducts: ['海鲜池'],
        images: ['/uploads/designs/temp-control.jpg'],
        status: 'active',
        createdAt: new Date('2026-03-21'),
        updatedAt: new Date('2026-03-21')
      },
      {
        _id: 'hl-003',
        name: '隐藏式铰链',
        category: '五金',
        description: '美观实用的隐藏式铰链设计',
        features: ['开启角度180°', '静音缓冲', '承重30kg'],
        applicableProducts: ['木质柜', '金属柜'],
        images: ['/uploads/designs/hidden-hinge.jpg'],
        status: 'active',
        createdAt: new Date('2026-03-22'),
        updatedAt: new Date('2026-03-22')
      }
    ];
    this.highlights.push(...sampleHighlights);

    // 产品系列示例
    const sampleSeries = [
      {
        _id: 'series-001',
        code: 'JS-LUX',
        name: '金属奢华系列',
        category: '金属制品',
        description: '高端金属展示柜系列，采用304不锈钢',
        features: ['304不锈钢', '拉丝/镜面可选', 'LED照明'],
        targetCustomers: '高端商场、奢侈品店',
        priceRange: { min: 5000, max: 15000 },
        products: ['prod-001'],
        status: 'active',
        createdAt: new Date('2026-03-20')
      },
      {
        _id: 'series-002',
        code: 'MZ-CLASSIC',
        name: '木质经典系列',
        category: '木质制品',
        description: '传统与现代结合的木质产品系列',
        features: ['E0级环保板材', '钢琴烤漆', '大容量储物'],
        targetCustomers: '餐厅、酒店、办公室',
        priceRange: { min: 3000, max: 8000 },
        products: ['prod-002'],
        status: 'active',
        createdAt: new Date('2026-03-21')
      },
      {
        _id: 'series-003',
        code: 'HXC-PRO',
        name: '海鲜池专业系列',
        category: '海鲜池',
        description: '商用海鲜池专业解决方案',
        features: ['循环水系统', '恒温控制', '增氧系统'],
        targetCustomers: '海鲜餐厅、水产市场',
        priceRange: { min: 8000, max: 20000 },
        products: ['prod-003'],
        status: 'active',
        createdAt: new Date('2026-03-22')
      }
    ];
    this.series.push(...sampleSeries);

    console.log('✅ 设计管理示例数据已加载:', this.highlights.length, '个亮点,', this.series.length, '个系列');
  }

  // ========== 设计亮点库 ==========
  
  // 获取设计亮点列表
  async getHighlights(query = {}) {
    const { category, keyword, status = 'active' } = query;
    let filtered = [...this.highlights];
    
    if (status) filtered = filtered.filter(h => h.status === status);
    if (category) filtered = filtered.filter(h => h.category === category);
    if (keyword) {
      const k = keyword.toLowerCase();
      filtered = filtered.filter(h => 
        h.name.toLowerCase().includes(k) ||
        h.description.toLowerCase().includes(k)
      );
    }
    
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  // 获取设计亮点详情
  async getHighlightById(id) {
    return this.highlights.find(h => h._id === id);
  }

  // 创建设计亮点
  async createHighlight(data) {
    const highlight = {
      _id: generateId(),
      ...data,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.highlights.push(highlight);
    return highlight;
  }

  // 更新设计亮点
  async updateHighlight(id, data) {
    const highlight = this.highlights.find(h => h._id === id);
    if (!highlight) return null;
    
    Object.assign(highlight, data, { updatedAt: new Date() });
    return highlight;
  }

  // 删除设计亮点
  async deleteHighlight(id) {
    const index = this.highlights.findIndex(h => h._id === id);
    if (index === -1) return false;
    
    this.highlights[index].status = 'deleted';
    this.highlights[index].updatedAt = new Date();
    return true;
  }

  // ========== 产品系列 ==========
  
  // 获取产品系列列表
  async getSeries(query = {}) {
    const { category, status = 'active' } = query;
    let filtered = [...this.series];
    
    if (status) filtered = filtered.filter(s => s.status === status);
    if (category) filtered = filtered.filter(s => s.category === category);
    
    return filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  // 获取系列详情
  async getSeriesById(id) {
    return this.series.find(s => s._id === id);
  }

  // 创建产品系列
  async createSeries(data) {
    const series = {
      _id: generateId(),
      ...data,
      status: 'active',
      createdAt: new Date()
    };
    this.series.push(series);
    return series;
  }

  // 更新产品系列
  async updateSeries(id, data) {
    const series = this.series.find(s => s._id === id);
    if (!series) return null;
    
    Object.assign(series, data, { updatedAt: new Date() });
    return series;
  }

  // 删除产品系列
  async deleteSeries(id) {
    const index = this.series.findIndex(s => s._id === id);
    if (index === -1) return false;
    
    this.series[index].status = 'deleted';
    this.series[index].updatedAt = new Date();
    return true;
  }

  // ========== 图纸版本管理 ==========
  
  // 创建图纸版本
  async createDrawingVersion(data) {
    const version = {
      _id: generateId(),
      ...data,
      version: await this.getNextVersion(data.drawingId),
      createdAt: new Date()
    };
    this.versions.push(version);
    return version;
  }

  // 获取下一个版本号
  async getNextVersion(drawingId) {
    const versions = this.versions.filter(v => v.drawingId === drawingId);
    if (versions.length === 0) return 'V1.0';
    const maxVersion = Math.max(...versions.map(v => parseFloat(v.version.replace('V', ''))));
    return `V${(maxVersion + 0.1).toFixed(1)}`;
  }

  // 获取图纸版本历史
  async getDrawingVersions(drawingId) {
    return this.versions
      .filter(v => v.drawingId === drawingId)
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  // ========== 统计 ==========
  
  async getStatistics() {
    return {
      totalHighlights: this.highlights.filter(h => h.status === 'active').length,
      totalSeries: this.series.filter(s => s.status === 'active').length,
      categoryStats: this.getCategoryStats()
    };
  }

  getCategoryStats() {
    const stats = {};
    this.highlights.forEach(h => {
      if (h.status === 'active') {
        stats[h.category] = (stats[h.category] || 0) + 1;
      }
    });
    return stats;
  }
}

module.exports = new MemoryDesignService();
