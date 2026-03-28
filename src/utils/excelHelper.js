const xlsx = require('xlsx');

class ExcelHelper {
  // 导出数据到Excel
  static exportToExcel(data, sheetName = 'Sheet1') {
    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, sheetName);
    return xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });
  }

  // 从Excel导入数据
  static importFromExcel(buffer) {
    const wb = xlsx.read(buffer, { type: 'buffer' });
    const ws = wb.Sheets[wb.SheetNames[0]];
    return xlsx.utils.sheet_to_json(ws);
  }

  // 生成订单导出模板
  static generateOrderTemplate() {
    const template = [
      {
        '订单编号': 'SO202603280001',
        '客户名称': '示例客户',
        '产品名称': '不锈钢展示柜',
        '数量': 3,
        '优先级': '加急/普通/VIP优先',
        '交付日期': '2026-04-15',
        '特殊要求': '客户特殊要求描述',
        '备注': ''
      }
    ];
    return this.exportToExcel(template, '订单导入模板');
  }

  // 生成生产订单导出模板
  static generateProductionOrderTemplate() {
    const template = [
      {
        '生产订单编号': 'PO202603280001',
        '客户名称': '示例客户',
        '产品编码': 'JS202503230001',
        '产品名称': '不锈钢展示柜-标准款',
        '数量': 3,
        '优先级': '加急',
        '交付日期': '2026-04-15',
        '特殊要求': '香槟金色',
        '状态': '待排产'
      }
    ];
    return this.exportToExcel(template, '生产订单导入模板');
  }

  // 生成图纸导出模板
  static generateDrawingTemplate() {
    const template = [
      {
        '产品编码': 'JS202503230001',
        '图纸名称': '加工图纸',
        '版本': 'V1.0',
        'PDF路径': '/uploads/drawings/JS001.pdf',
        'DWG路径': '/uploads/drawings/JS001.dwg',
        '预览图路径': '/uploads/drawings/JS001-preview.jpg'
      }
    ];
    return this.exportToExcel(template, '图纸导入模板');
  }
}

module.exports = ExcelHelper;
