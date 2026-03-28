const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { auth, checkRole } = require('../../../middleware/auth');

// 公开接口
router.post('/login', authController.login);

// 需要认证
router.get('/me', auth, authController.me);
router.post('/change-password', auth, authController.changePassword);

// 管理员接口
router.post('/users', auth, checkRole(['admin']), authController.createUser);
router.get('/users', auth, checkRole(['admin', 'manager']), authController.getUsers);

module.exports = router;
