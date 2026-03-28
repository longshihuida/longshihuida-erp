const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');

// 客户CRUD
router.post('/', customerController.create);
router.get('/', customerController.list);
router.get('/search', customerController.search);
router.get('/statistics', customerController.statistics);
router.get('/:id', customerController.detail);
router.put('/:id', customerController.update);
router.delete('/:id', customerController.delete);

// 分配客户
router.post('/:id/assign', customerController.assign);

module.exports = router;
