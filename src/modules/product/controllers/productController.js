// 使用内存存储服务（开发和测试用）
const productService = require('../services/memoryProductService');
const ExcelHelper = require('../../../utils/excelHelper');

class ProductController {
  // 创建产品
  async create(req, res) {
    try {
      const productData = {
        ...req.body,
        createdBy: req.user?.id
      };
      
      const product = await productService.createProduct(productData);
      res.status(201).json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 获取产品列表
  async list(req, res) {
    try {
      const result = await productService.getProducts(req.query);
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

  // 获取产品详情
  async detail(req, res) {
    try {
      const product = await productService.getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: '产品不存在'
        });
      }
      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 获取业务端视图
  async businessView(req, res) {
    try {
      const product = await productService.getBusinessView(req.params.id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: '产品不存在'
        });
      }
      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 获取车间端视图
  async workshopView(req, res) {
    try {
      const product = await productService.getWorkshopView(req.params.id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: '产品不存在'
        });
      }
      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 获取发货端视图
  async shippingView(req, res) {
    try {
      const product = await productService.getShippingView(req.params.id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: '产品不存在'
        });
      }
      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 更新产品
  async update(req, res) {
    try {
      const updateData = {
        ...req.body,
        updatedBy: req.user?.id
      };
      
      const product = await productService.updateProduct(req.params.id, updateData);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: '产品不存在'
        });
      }
      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 删除产品
  async delete(req, res) {
    try {
      const product = await productService.deleteProduct(req.params.id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: '产品不存在'
        });
      }
      res.json({
        success: true,
        message: '产品已停用'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 提交非标审批
  async submitCustom(req, res) {
    try {
      const approvalData = {
        ...req.body,
        submitter: req.user?.id,
        submitTime: Date.now()
      };
      
      const product = await productService.submitCustomApproval(req.params.id, approvalData);
      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 审批非标产品
  async approveCustom(req, res) {
    try {
      const approvalResult = {
        ...req.body,
        approver: req.user?.id
      };
      
      const product = await productService.approveCustom(req.params.id, approvalResult);
      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 获取分类列表
  async categories(req, res) {
    try {
      const categories = await productService.getCategories();
      res.json({
        success: true,
        data: categories
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // 搜索产品
  async search(req, res) {
    try {
      const { keyword, category, limit } = req.query;
      const products = await productService.searchProducts(keyword, category, limit);
      res.json({
        success: true,
        data: products
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // ========== Excel导入导出 ==========

  // 导出产品
  async exportProducts(req, res) {
    try {
      const result = await productService.getProducts();
      const products = result.products || [];
      const data = products.map(p => ({
        '产品编码': p.code,
        '产品名称': p.name,
        '分类': p.category,
        '子分类': p.subCategory,
        '类型': p.type,
        '状态': p.status,
        '参考价最低': p.businessView?.referencePrice?.min || 0,
        '参考价最高': p.businessView?.referencePrice?.max || 0,
        '成本价': p.priceInfo?.costPrice || 0
      }));
      
      const buffer = ExcelHelper.exportToExcel(data, '产品列表');
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=products.xlsx');
      res.send(buffer);
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 导入产品
  async importProducts(req, res) {
    try {
      if (!req.files || !req.files.file) {
        return res.status(400).json({ success: false, message: '请上传Excel文件' });
      }
      
      const data = ExcelHelper.importFromExcel(req.files.file.data);
      const results = [];
      
      for (const row of data) {
        try {
          const product = await productService.createProduct({
            name: row['产品名称'],
            category: row['分类'],
            subCategory: row['子分类'],
            type: row['类型'] || '标准产品',
            businessView: {
              referencePrice: {
                min: parseInt(row['参考价最低']) || 0,
                max: parseInt(row['参考价最高']) || 0
              }
            }
          });
          results.push({ success: true, data: product });
        } catch (e) {
          results.push({ success: false, error: e.message, row });
        }
      }
      
      res.json({ success: true, data: results });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 导出图纸
  async exportDrawings(req, res) {
    try {
      const result = await productService.getProducts();
      const products = result.products || [];
      let allDrawings = [];
      
      products.forEach(p => {
        const drawings = p.workshopView?.drawings || [];
        drawings.forEach(d => {
          allDrawings.push({
            '产品编码': p.code,
            '产品名称': p.name,
            '图纸名称': d.name,
            '版本': d.version,
            'PDF路径': d.pdfUrl,
            'DWG路径': d.dwgUrl,
            '预览图路径': d.previewUrl
          });
        });
      });
      
      const buffer = ExcelHelper.exportToExcel(allDrawings, '图纸清单');
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=drawings.xlsx');
      res.send(buffer);
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 导入图纸
  async importDrawings(req, res) {
    try {
      if (!req.files || !req.files.file) {
        return res.status(400).json({ success: false, message: '请上传Excel文件' });
      }
      
      const data = ExcelHelper.importFromExcel(req.files.file.data);
      const results = [];
      
      for (const row of data) {
        try {
          const productCode = row['产品编码'];
          const product = await productService.findByCode(productCode);
          if (!product) {
            results.push({ success: false, error: '产品不存在', row });
            continue;
          }
          
          // 添加图纸到产品
          if (!product.workshopView) product.workshopView = {};
          if (!product.workshopView.drawings) product.workshopView.drawings = [];
          
          product.workshopView.drawings.push({
            name: row['图纸名称'],
            version: row['版本'] || 'V1.0',
            pdfUrl: row['PDF路径'],
            dwgUrl: row['DWG路径'],
            previewUrl: row['预览图路径']
          });
          
          results.push({ success: true, message: '图纸添加成功' });
        } catch (e) {
          results.push({ success: false, error: e.message, row });
        }
      }
      
      res.json({ success: true, data: results });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 下载图纸模板
  async downloadDrawingTemplate(req, res) {
    try {
      const buffer = ExcelHelper.generateDrawingTemplate();
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.setHeader('Content-Disposition', 'attachment; filename=drawing_template.xlsx');
      res.send(buffer);
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

module.exports = new ProductController();
