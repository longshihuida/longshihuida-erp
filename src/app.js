const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const { auth } = require('./middleware/auth');
const authRoutes = require('./modules/auth/routes/authRoutes');
const productRoutes = require('./modules/product/routes/productRoutes');
const customerRoutes = require('./modules/customer/routes/customerRoutes');
const productionRoutes = require('./modules/production/routes/productionRoutes');
const salesRoutes = require('./modules/sales/routes/salesRoutes');
const warehouseRoutes = require('./modules/warehouse/routes/warehouseRoutes');
const designRoutes = require('./modules/design/routes/designRoutes');
const financeRoutes = require('./modules/finance/routes/financeRoutes');

const app = express();

// 连接数据库
connectDB();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// 公开路由
app.use('/api/auth', authRoutes);

// 需要认证的路由
app.use('/api/products', auth, productRoutes);
app.use('/api/customers', auth, customerRoutes);
app.use('/api/production', auth, productionRoutes);
app.use('/api/sales', auth, salesRoutes);
app.use('/api/warehouse', auth, warehouseRoutes);
app.use('/api/design', auth, designRoutes);
app.use('/api/finance', auth, financeRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: '服务器内部错误'
  });
});

module.exports = app;
