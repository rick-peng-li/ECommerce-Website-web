# ECommerce Website

一个基于 React 和 Node.js 的全栈电子商务网站项目。

## 项目简介

本项目是一个功能完整的电子商务网站，采用前后端分离架构。前端使用 React + Vite 构建，后端使用 Express.js 提供 API 服务，数据存储采用 MongoDB。

## 技术架构

### 前端技术栈
- **Vite 5.2** - 构建工具
- **React 18.3** - UI 框架
- **Material UI 5.15** - UI 组件库
- **Redux Toolkit 2.2** - 状态管理
- **React Router 6.23** - 路由管理
- **Axios 1.7** - HTTP 请求
- **React Multi Carousel 2.8** - 轮播组件

### 后端技术栈
- **Express.js 4.19** - Web 框架
- **MongoDB + Mongoose 8.4** - 数据库
- **Paytm SDK** - 支付集成

## 项目结构

```
ECommerce-Website-web/
├── client/                    # 前端应用
│   ├── src/
│   │   ├── components/       # 公共组件
│   │   │   ├── Cart/         # 购物车组件
│   │   │   │   ├── CartItem.jsx
│   │   │   │   ├── EmptyCart.jsx
│   │   │   │   └── TotalView.jsx
│   │   │   ├── Header/       # 头部导航
│   │   │   │   └── Header.jsx
│   │   │   ├── Home/         # 首页组件
│   │   │   │   ├── Banner.jsx
│   │   │   │   ├── MidSection.jsx
│   │   │   │   ├── MidSlide.jsx
│   │   │   │   ├── NavBar.jsx
│   │   │   │   └── Slide.jsx
│   │   │   ├── Login/        # 登录组件
│   │   │   │   └── LoginDialog.jsx
│   │   │   ├── Product/      # 商品组件
│   │   │   │   └── Product.jsx
│   │   │   └── TemplateProvider.jsx
│   │   ├── context/          # React Context
│   │   │   └── ContextProvider.jsx
│   │   ├── constants/        # 常量数据
│   │   │   └── data.js
│   │   ├── pages/           # 页面组件
│   │   │   ├── Cart/         # 购物车页面
│   │   │   │   └── Cart.jsx
│   │   │   ├── Home/         # 首页
│   │   │   │   └── Home.jsx
│   │   │   ├── NotFound/     # 404页面
│   │   │   │   └── NotFound.jsx
│   │   │   └── ProductDetail/ # 商品详情页
│   │   │       └── ProductDetail.jsx
│   │   ├── router/           # 路由配置
│   │   │   └── index.jsx
│   │   ├── services/         # API 服务
│   │   │   └── api.js
│   │   ├── store/            # Redux 状态管理
│   │   │   ├── slices/       # RTK Slices
│   │   │   │   ├── cartSlice.js
│   │   │   │   └── productSlice.js
│   │   │   └── store.js
│   │   ├── utils/           # 工具函数
│   │   │   ├── paytm.js
│   │   │   └── util.js
│   │   ├── App.jsx          # 应用入口
│   │   ├── main.jsx         # 渲染入口
│   │   └── index.css        # 全局样式
│   ├── index.html           # HTML 模板
│   ├── vite.config.js       # Vite 配置
│   └── package.json
│
├── server/                   # 后端应用
│   ├── constants/           # 常量数据
│   │   └── product.js
│   ├── controller/          # 控制器
│   │   ├── cart-controller.js
│   │   ├── payment-controller.js
│   │   ├── product-controller.js
│   │   └── user-controller.js
│   ├── database/            # 数据库连接
│   │   └── db.js
│   ├── model/               # 数据模型
│   │   ├── cartSchema.js
│   │   ├── productSchema.js
│   │   └── userSchema.js
│   ├── routes/              # 路由
│   │   └── route.js
│   ├── paytm/               # Paytm 支付
│   │   ├── PaytmChecksum.js
│   │   └── package.json
│   ├── default.js           # 默认数据初始化
│   ├── index.js             # 服务入口
│   └── package.json
│
├── .gitignore
└── README.md
```

## 功能模块

### 1. 首页模块 (Home)
- **Banner** - 顶部横幅轮播
- **NavBar** - 分类导航栏
- **MidSlide** - 中间促销幻灯片
- **MidSection** - 中间内容区
- **Slide** - 商品展示滑动区

### 2. 商品详情模块 (ProductDetail)
- 商品详细信息展示
- 价格和折扣信息
- 添加购物车 / 立即购买

### 3. 购物车模块 (Cart)
- 购物车商品管理
- 数量调整
- 金额汇总
- 清空购物车

### 4. 用户模块 (Login)
- 用户注册 / 登录功能
- 登录对话框

### 5. 支付模块 (Payment)
- Paytm 支付网关集成
- 支付回调处理

## 页面路由

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | Home | 首页，展示商品列表 |
| `/product/:id` | ProductDetail | 商品详情页 |
| `/cart` | Cart | 购物车页面 |
| `*` | NotFound | 404 页面 |

## API 接口设计

### 用户接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/signup` | 用户注册 |
| POST | `/login` | 用户登录 |

### 商品接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/products` | 获取所有商品 |
| GET | `/product/:id` | 获取单个商品 |

### 购物车接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/cart/add` | 添加商品到购物车 |
| POST | `/cart/remove` | 从购物车移除商品 |
| GET | `/cart/:username` | 获取用户购物车 |
| POST | `/cart/update` | 更新购物车商品数量 |
| POST | `/cart/clear` | 清空购物车 |

### 支付接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/payment` | 获取支付网关参数 |
| POST | `/callback` | 支付回调处理 |

## 数据库模型

### User (用户)
```javascript
{
  firstname: String,      // 名
  lastname: String,       // 姓
  username: String,       // 用户名 (唯一)
  email: String,         // 邮箱 (唯一)
  password: String,      // 密码
  phone: String          // 电话
}
```

### Product (商品)
```javascript
{
  id: String,            // 商品ID
  url: String,           // 图片URL
  detailUrl: String,     // 详情图片URL
  title: {               // 标题
    shortTitle: String,   // 短标题
    longTitle: String    // 长标题
  },
  price: {               // 价格
    mrp: Number,         // 原价
    cost: Number,         // 售价
    discount: String     // 折扣
  },
  quantity: Number,       // 数量
  description: String,   // 描述
  discount: String,      // 额外折扣
  tagline: String        // 标签
}
```

### Cart (购物车)
```javascript
{
  user: {
    username: String
  },
  cartItems: [{
    product: {
      id: String
    },
    quantity: Number,
    price: {
      price: Number
    }
  }]
}
```

## 启动方式

### 环境要求
- Node.js >= 18
- MongoDB 数据库
- npm 或 yarn

### 1. 配置环境变量

在 `server` 目录下创建 `.env` 文件：

```env
DB_USERNAME=your_mongodb_username
DB_PASSWORD=your_mongodb_password
PAYTM_MERCHANT_KEY=your_merchant_key
PAYTM_MID=your_merchant_id
PAYTM_WEBSITE=your_website
PAYTM_CHANNEL_ID=your_channel_id
PAYTM_INDUSTRY_TYPE_ID=your_industry_type
PAYTM_CUST_ID=your_customer_id
```

### 2. 启动后端服务

```bash
cd server
npm install
npm run dev
```

后端服务将运行在 `http://localhost:8000`

### 3. 启动前端服务

```bash
cd client
npm install
npm run dev
```

前端服务将运行在 `http://localhost:3000`

### 4. 访问项目

打开浏览器访问 `http://localhost:3000`

## 数据初始化

启动服务器时，会自动初始化默认商品数据到 MongoDB 数据库中。

## 主要特性

1. **响应式设计** - 支持移动端和桌面端
2. **Redux Toolkit** - 现代化的状态管理方案
3. **Material UI** - 现代化的 Material Design 风格
4. **模块化组件** - 清晰的组件划分
5. **RESTful API** - 规范化的 API 设计
6. **Vite** - 快速的构建工具
7. **支付集成** - Paytm 支付网关集成
