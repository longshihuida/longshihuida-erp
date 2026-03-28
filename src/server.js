require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`🚀 龙时汇达ERP服务器运行在端口 ${PORT}`);
  console.log(`📦 产品库模块已加载`);
  console.log(`📝 API文档: http://localhost:${PORT}/api/products`);
});
