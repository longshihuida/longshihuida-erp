const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// 产品CRUD
router.post('/', productController.create);
router.get('/', productController.list);
router.get('/categories', productController.categories);
router.get('/search', productController.search);
router.get('/:id', productController.detail);
router.put('/:id', productController.update);
router.delete('/:id', productController.delete);

// 三视图
router.get('/:id/business-view', productController.businessView);
router.get('/:id/workshop-view', productController.workshopView);
router.get('/:id/shipping-view', productController.shippingView);

// 非标审批
router.post('/:id/custom-approval', productController.submitCustom);
router.post('/:id/custom-approval/approve', productController.approveCustom);

// Excel导入导出
router.get('/export/products', productController.exportProducts);
router.post('/import/products', productController.importProducts);
router.get('/export/drawings', productController.exportDrawings);
router.post('/import/drawings', productController.importDrawings);
router.get('/template/drawings', productController.downloadDrawingTemplate);

module.exports = router;
