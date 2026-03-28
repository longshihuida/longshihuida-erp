const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const initAdmin = async () => {
  try {
    // 连接数据库
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
    
    // 检查是否已存在admin账号
    const existingAdmin = await User.findOne({ username: 'admin' });
    
    if (existingAdmin) {
      console.log('✅ Admin账号已存在');
      console.log('   用户名: admin');
      console.log('   密码: ZhouGeERP2024');
      process.exit(0);
    }
    
    // 创建admin账号
    const admin = await User.create({
      username: 'admin',
      password: 'ZhouGeERP2024',
      name: '系统管理员',
      email: 'admin@longshihuida.com',
      role: 'admin',
      department: '管理部',
      status: 'active'
    });
    
    console.log('✅ Admin账号创建成功！');
    console.log('   用户名: admin');
    console.log('   密码: ZhouGeERP2024');
    console.log('   角色: admin');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ 初始化失败:', error.message);
    process.exit(1);
  }
};

initAdmin();
