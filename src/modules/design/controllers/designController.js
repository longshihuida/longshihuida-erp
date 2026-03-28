const designService = require('../services/memoryDesignService');

class DesignController {
  // ========== 设计亮点 ==========
  
  // 获取设计亮点列表
  async getHighlights(req, res) {
    try {
      const highlights = await designService.getHighlights(req.query);
      res.json({ success: true, data: highlights });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 获取设计亮点详情
  async getHighlightById(req, res) {
    try {
      const highlight = await designService.getHighlightById(req.params.id);
      if (!highlight) {
        return res.status(404).json({ success: false, message: '设计亮点不存在' });
      }
      res.json({ success: true, data: highlight });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 创建设计亮点
  async createHighlight(req, res) {
    try {
      const highlight = await designService.createHighlight(req.body);
      res.status(201).json({ success: true, data: highlight });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 更新设计亮点
  async updateHighlight(req, res) {
    try {
      const highlight = await designService.updateHighlight(req.params.id, req.body);
      if (!highlight) {
        return res.status(404).json({ success: false, message: '设计亮点不存在' });
      }
      res.json({ success: true, data: highlight });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 删除设计亮点
  async deleteHighlight(req, res) {
    try {
      const result = await designService.deleteHighlight(req.params.id);
      if (!result) {
        return res.status(404).json({ success: false, message: '设计亮点不存在' });
      }
      res.json({ success: true, message: '删除成功' });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 产品系列 ==========
  
  // 获取产品系列列表
  async getSeries(req, res) {
    try {
      const series = await designService.getSeries(req.query);
      res.json({ success: true, data: series });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 获取系列详情
  async getSeriesById(req, res) {
    try {
      const series = await designService.getSeriesById(req.params.id);
      if (!series) {
        return res.status(404).json({ success: false, message: '产品系列不存在' });
      }
      res.json({ success: true, data: series });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 创建产品系列
  async createSeries(req, res) {
    try {
      const series = await designService.createSeries(req.body);
      res.status(201).json({ success: true, data: series });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 更新产品系列
  async updateSeries(req, res) {
    try {
      const series = await designService.updateSeries(req.params.id, req.body);
      if (!series) {
        return res.status(404).json({ success: false, message: '产品系列不存在' });
      }
      res.json({ success: true, data: series });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 删除产品系列
  async deleteSeries(req, res) {
    try {
      const result = await designService.deleteSeries(req.params.id);
      if (!result) {
        return res.status(404).json({ success: false, message: '产品系列不存在' });
      }
      res.json({ success: true, message: '删除成功' });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 图纸版本 ==========
  
  // 创建图纸版本
  async createDrawingVersion(req, res) {
    try {
      const version = await designService.createDrawingVersion(req.body);
      res.status(201).json({ success: true, data: version });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // 获取图纸版本历史
  async getDrawingVersions(req, res) {
    try {
      const versions = await designService.getDrawingVersions(req.params.drawingId);
      res.json({ success: true, data: versions });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ========== 统计 ==========
  
  async getStatistics(req, res) {
    try {
      const stats = await designService.getStatistics();
      res.json({ success: true, data: stats });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

module.exports = new DesignController();
