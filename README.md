# ProjectHub

ProjectHub是一个现代化的项目计划管理系统，类似于OpenProject，提供了完整的项目管理功能，包括任务管理、甘特图、看板、工时跟踪、报表分析等。

## 功能特性

- 📊 项目管理：创建、编辑、删除项目
- 📋 任务管理：任务的完整生命周期管理
- 📈 甘特图：可视化项目进度和任务依赖关系
- 📌 看板：敏捷开发的看板视图
- ⏰ 工时跟踪：记录和分析工作时间
- 👥 成员管理：团队协作和权限控制
- 📊 报表分析：项目进度和绩效分析
- 📁 文件管理：项目文档和资源管理
- 🔔 通知系统：实时消息推送
- 📱 移动端适配：响应式设计和PWA支持

## 技术栈

### 前端
- React 18 + TypeScript
- Vite 构建工具
- Ant Design UI 组件库
- TailwindCSS 样式框架
- Redux Toolkit 状态管理
- React Router DOM 路由管理

### 后端
- NestJS Node.js框架
- SQLite 本地数据库
- Prisma ORM 数据库访问层
- JWT 认证和权限管理

## 快速开始

### 环境要求
- Node.js >= 16.x
- npm >= 8.x

### 安装依赖

1. 安装前端依赖：
```bash
cd frontend
npm install
```

2. 安装后端依赖：
```bash
cd backend
npm install
```

### 启动开发服务器

1. 启动后端服务：
```bash
cd backend
npm run start:dev
```

2. 启动前端服务：
```bash
cd frontend
npm run dev
```

3. 打开浏览器访问 `http://localhost:5174`（端口可能根据实际情况变化）

### 构建生产版本

1. 构建前端：
```bash
cd frontend
npm run build
```

2. 构建后端：
```bash
cd backend
npm run build
```

## 项目结构

```
ProjectHub/
├── frontend/           # 前端应用
│   ├── src/            # 源代码
│   │   ├── components/ # 公共组件
│   │   ├── pages/      # 页面组件
│   │   ├── store/      # Redux状态管理
│   │   ├── services/   # API服务
│   │   └── App.tsx     # 应用入口
│   └── index.html      # HTML模板
├── backend/            # 后端服务
│   ├── src/            # 源代码
│   │   ├── modules/    # 功能模块
│   │   ├── prisma/     # 数据库模型
│   │   └── main.ts     # 应用入口
│   └── prisma/         # Prisma配置
├── docs/               # 文档
└── README.md           # 项目说明
```

## 开发任务状态

查看 [任务清单](./docs/tasks.md) 了解项目开发进度。

## 许可证

MIT License