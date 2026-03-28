const express = require('express');
const router = express.Router();
const designController = require('../controllers/designController');

// ========== 设计亮点库 ==========
router.get('/highlights', designController.getHighlights);
router.get('/highlights/:id', designController.getHighlightById);
router.post('/highlights', designController.createHighlight);
router.put('/highlights/:id', designController.updateHighlight);
router.delete('/highlights/:id', designController.deleteHighlight);

// ========== 产品系列 ==========
router.get('/series', designController.getSeries);
router.get('/series/:id', designController.getSeriesById);
router.post('/series', designController.createSeries);
router.put('/series/:id', designController.updateSeries);
router.delete('/series/:id', designController.deleteSeries);

// ========== 图纸版本 ==========
router.post('/drawings/versions', designController.createDrawingVersion);
router.get('/drawings/:drawingId/versions', designController.getDrawingVersions);

// ========== 统计 ==========
router.get('/statistics', designController.getStatistics);

module.exports = router;
