# Vue 登录应用后端

这是一个基于 Node.js + Express + MySQL 的后端 API 服务器，为 Vue 前端应用提供用户认证和数据管理功能。

## 🚀 快速开始

### 方法 1：使用快速启动脚本（推荐）

```bash
# Windows 用户
quick-start.bat

# 或者手动执行以下步骤
```

### 方法 2：手动设置

1. **安装依赖**
   ```bash
   npm install
   ```

2. **配置环境变量**
   ```bash
   # 复制环境变量模板
   copy env.example .env
   
   # 编辑 .env 文件，设置数据库配置
   ```

3. **初始化数据库**
   ```bash
   npm run init-db
   ```

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

## 📋 可用脚本

| 脚本 | 描述 |
|------|------|
| `npm run dev` | 启动开发服务器（使用 nodemon） |
| `npm run start` | 启动生产服务器 |
| `npm run init-db` | 初始化数据库（使用 Node.js 脚本） |
| `npm run init-db-mysql` | 初始化数据库（使用 MySQL 命令行） |
| `npm run test-db` | 测试数据库连接 |
| `npm run setup` | 安装依赖并提示初始化数据库 |

## 🔧 数据库配置

### 默认配置
- **主机**: localhost
- **端口**: 3306
- **用户名**: root
- **数据库**: vue_login_app

### 环境变量
在 `.env` 文件中配置：
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=vue_login_app
DB_PORT=3306
```

## 🛠️ 故障排除

### 1. MySQL 连接问题

如果遇到 `'mysql' 不是内部或外部命令` 错误：

**解决方案**：
- 使用 `npm run init-db`（推荐）
- 或安装 MySQL 客户端工具
- 或使用 MySQL Workbench

### 2. 数据库连接失败

运行诊断工具：
```bash
npm run test-db
```

**常见问题**：
- MySQL 服务未启动
- 密码错误
- 端口被占用
- 防火墙阻止

### 3. 权限问题

确保 MySQL 用户有足够权限：
```sql
GRANT ALL PRIVILEGES ON vue_login_app.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

## 📁 项目结构

```
backend/
├── config/
│   └── database.js          # 数据库配置
├── middleware/
│   └── auth.js              # 认证中间件
├── models/
│   ├── User.js              # 用户模型
│   └── Attraction.js        # 景点模型
├── routes/
│   ├── auth.js              # 认证路由
│   ├── users.js             # 用户路由
│   ├── attractions.js       # 景点路由
│   ├── foods.js             # 美食路由
│   ├── hotels.js            # 酒店路由
│   └── routes.js            # 路由汇总
├── init-database.js         # 数据库初始化脚本
├── test-db-connection.js    # 数据库连接测试
├── server.js                # 主服务器文件
├── database_init.sql        # SQL 初始化脚本
├── quick-start.bat          # Windows 快速启动脚本
└── 数据库初始化指南.md       # 详细指南
```

## 🔐 API 端点

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/google` - Google OAuth 登录
- `POST /api/auth/logout` - 用户登出
- `GET /api/auth/profile` - 获取用户信息

### 用户相关
- `GET /api/users` - 获取用户列表
- `GET /api/users/:id` - 获取特定用户
- `PUT /api/users/:id` - 更新用户信息
- `DELETE /api/users/:id` - 删除用户

### 数据相关
- `GET /api/attractions` - 获取景点列表
- `GET /api/foods` - 获取美食列表
- `GET /api/hotels` - 获取酒店列表

## 📊 数据库表结构

- **users** - 用户信息
- **user_actions** - 用户行为日志
- **page_views** - 页面访问记录
- **login_attempts** - 登录尝试记录
- **user_sessions** - 用户会话
- **device_info** - 设备信息

## 🔒 安全特性

- JWT 认证
- 密码加密（bcrypt）
- 请求频率限制
- CORS 配置
- 输入验证
- SQL 注入防护

## 📝 开发说明

### 添加新路由
1. 在 `routes/` 目录创建新文件
2. 在 `routes/routes.js` 中注册路由
3. 在 `server.js` 中挂载路由

### 添加新模型
1. 在 `models/` 目录创建新文件
2. 定义数据结构和查询方法
3. 在路由中使用模型

### 环境变量
- 开发环境：`.env`
- 生产环境：系统环境变量

## 🤝 贡献

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 📄 许可证

MIT License

## 🆘 支持

如果遇到问题：
1. 查看 `数据库初始化指南.md`
2. 运行 `npm run test-db`
3. 检查 MySQL 服务状态
4. 查看错误日志 