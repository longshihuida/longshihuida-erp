# 龙时汇达ERP系统

🏭 龙时汇达企业资源计划管理系统 - 专为制造业定制的ERP解决方案

## 📋 项目简介

龙时汇达ERP系统是一个专为制造业（金属制品、木质制品、海鲜池）设计的企业资源计划管理系统，涵盖销售、生产、仓储、设计、财务等全流程管理。

## 🚀 技术栈

- **后端**: Node.js 22 + Express
- **前端**: 原生 HTML/CSS/JavaScript
- **数据库**: MongoDB 7.0
- **认证**: JWT + bcrypt
- **Excel**: xlsx

## 📦 功能模块

### 八大核心模块

| 模块 | 功能 | 状态 |
|------|------|------|
| 1. 产品管理 | 产品库、BOM、工艺路线、图纸管理 | ✅ 完成 |
| 2. 客户管理 | 客户信息、等级管理 | ✅ 完成 |
| 3. 销售管理 | 询价→报价→合同全流程 | ✅ 完成 |
| 4. 生产管理 | 生产订单、车间工单、排产 | ✅ 完成 |
| 5. 仓储管理 | 入库、出库、库存预警 | ✅ 完成 |
| 6. 设计管理 | 设计亮点库、产品系列 | ✅ 完成 |
| 7. 财务管理 | 应收款、收款、提成 | ✅ 完成 |
| 8. 质量管理 | 质检标准（集成） | ✅ 完成 |

### 附加功能
- ✅ Excel导入导出
- ✅ JWT用户认证
- ✅ 角色权限控制
- ✅ 三视图管理（业务/车间/发货）

## 🔧 安装部署

### 环境要求
- Node.js 22+
- MongoDB 7.0+

### 安装步骤

```bash
# 1. 克隆代码
git clone https://github.com/YOUR_USERNAME/longshihuida-erp.git
cd longshihuida-erp

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env
# 编辑 .env 文件，配置MongoDB连接

# 4. 初始化数据库
node src/scripts/initAdmin.js

# 5. 启动服务
npm start
```

### 默认账号
```
用户名: admin
密码: ZhouGeERP2024
```

## 📁 项目结构

```
longshihuida-erp/
├── public/                 # 前端页面
│   ├── index.html
│   ├── login.html
│   ├── product-library.html
│   └── ...
├── src/
│   ├── models/            # 数据模型
│   ├── modules/           # 业务模块
│   ├── middleware/        # 中间件
│   ├── config/            # 配置文件
│   └── utils/             # 工具函数
├── .env                   # 环境变量
└── package.json
```

## 🌐 访问地址

- 本地: http://localhost:3004
- 默认端口: 3004

## 📝 API文档

### 认证
- `POST /api/auth/login` - 登录
- `GET /api/auth/me` - 获取当前用户

### 产品
- `GET /api/products` - 产品列表
- `POST /api/products` - 创建产品
- `GET /api/products/:id` - 产品详情

### 销售
- `GET /api/sales/inquiries` - 询价列表
- `POST /api/sales/quotes` - 创建报价
- `GET /api/sales/contracts` - 合同列表

### 生产
- `GET /api/production/orders` - 生产订单
- `POST /api/production/orders` - 创建订单

### 仓储
- `GET /api/warehouse/inventory` - 库存查询
- `POST /api/warehouse/stock-in` - 入库
- `POST /api/warehouse/stock-out` - 出库

## 🔒 安全说明

- 所有API（除登录）需要JWT认证
- 密码使用bcrypt加密存储
- 支持角色权限控制（admin/manager/sales/production/warehouse）

## 📄 许可证

MIT License

## 👥 开发团队

- 开发: 小时二号（AI助手）
- 需求: 燕飞大哥
- 总指挥: 小时一号

---

**最后更新**: 2026-03-28
