# ProjectHub - 项目计划管理系统设计文档

## 1. 系统概述

### 1.1 项目背景
ProjectHub是一个现代化的项目计划管理系统，旨在为团队提供高效的项目规划、任务跟踪、进度监控和协作功能。系统设计参考了OpenProject的核心功能，并结合现代化的用户体验设计。

### 1.2 设计目标
- 提供直观易用的项目管理界面
- 支持多项目并行管理
- 实现实时的任务状态跟踪
- 提供丰富的项目进度可视化
- 支持团队协作和权限管理
- 确保系统的可扩展性和性能

### 1.3 核心功能
- 项目创建和配置管理
- 任务分解结构(WBS)
- 甘特图和时间线视图
- 看板任务管理
- 里程碑管理
- 资源分配和工时跟踪
- 团队协作和通知
- 报表和分析

## 2. 系统架构设计

### 2.1 整体架构
```mermaid
graph TB
    A[前端界面] --> B[API网关]
    B --> C[认证服务]
    B --> D[项目管理服务]
    B --> E[任务管理服务]
    B --> F[用户管理服务]
    B --> G[通知服务]
    
    D --> H[数据库]
    E --> H
    F --> H
    G --> I[消息队列]
    
    J[文件存储] --> B
    K[缓存层] --> B
```

### 2.2 技术栈选择

#### 前端技术栈
- **框架**: React 18 + TypeScript
- **状态管理**: Redux Toolkit
- **UI组件库**: Ant Design
- **图表库**: ECharts
- **甘特图**: @dhtmlx/trial
- **构建工具**: Vite
- **样式**: TailwindCSS

#### 后端技术栈
- **框架**: Node.js + NestJS
- **数据库**: SQLite (本地文件数据库) + Redis (缓存)
- **ORM**: Prisma
- **认证**: JWT + OAuth 2.0
- **文件存储**: 本地文件系统
- **消息队列**: Redis

#### 部署和运维
- **容器化**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **监控**: Prometheus + Grafana
- **数据备份**: SQLite文件定期备份

## 3. 数据库设计

### 3.1 核心实体关系图
```mermaid
graph TB
    A[用户 User] --> B[项目成员 ProjectMember]
    B --> C[项目 Project]
    C --> D[任务 Task]
    C --> E[里程碑 Milestone]
    D --> F[任务依赖 TaskDependency]
    D --> G[工时记录 TimeEntry]
    A --> G
    D --> H[任务评论 TaskComment]
    A --> H
```

### 3.2 核心数据表设计

#### 用户表 (users)
```sql
CREATE TABLE users (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    first_name TEXT,
    last_name TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'user',
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### 项目表 (projects)
```sql
CREATE TABLE projects (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    name TEXT NOT NULL,
    description TEXT,
    project_key TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'active',
    start_date DATE,
    end_date DATE,
    progress INTEGER DEFAULT 0,
    owner_id TEXT REFERENCES users(id),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### 任务表 (tasks)
```sql
CREATE TABLE tasks (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
    parent_id TEXT REFERENCES tasks(id),
    title TEXT NOT NULL,
    description TEXT,
    task_type TEXT DEFAULT 'task',
    status TEXT DEFAULT 'new',
    priority TEXT DEFAULT 'normal',
    estimated_hours REAL,
    actual_hours REAL DEFAULT 0,
    progress INTEGER DEFAULT 0,
    start_date DATE,
    due_date DATE,
    assignee_id TEXT REFERENCES users(id),
    reporter_id TEXT REFERENCES users(id),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### 项目成员表 (project_members)
```sql
CREATE TABLE project_members (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
    user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    role TEXT DEFAULT 'member',
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(project_id, user_id)
);
```

#### 任务依赖表 (task_dependencies)
```sql
CREATE TABLE task_dependencies (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    predecessor_id TEXT REFERENCES tasks(id) ON DELETE CASCADE,
    successor_id TEXT REFERENCES tasks(id) ON DELETE CASCADE,
    dependency_type TEXT DEFAULT 'finish_to_start',
    lag_days INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(predecessor_id, successor_id)
);
```

#### 里程碑表 (milestones)
```sql
CREATE TABLE milestones (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    due_date DATE NOT NULL,
    status TEXT DEFAULT 'open',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### 工时记录表 (time_entries)
```sql
CREATE TABLE time_entries (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    task_id TEXT REFERENCES tasks(id) ON DELETE CASCADE,
    user_id TEXT REFERENCES users(id),
    hours REAL NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### 任务评论表 (task_comments)
```sql
CREATE TABLE task_comments (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    task_id TEXT REFERENCES tasks(id) ON DELETE CASCADE,
    user_id TEXT REFERENCES users(id),
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### 项目文件表 (project_files)
```sql
CREATE TABLE project_files (
    id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
    task_id TEXT REFERENCES tasks(id) ON DELETE SET NULL,
    filename TEXT NOT NULL,
    original_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    mime_type TEXT,
    uploaded_by TEXT REFERENCES users(id),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### 3.3 SQLite特定配置

#### 数据库初始化配置
```sql
-- 启用外键约束
PRAGMA foreign_keys = ON;

-- 设置WAL模式提高并发性能
PRAGMA journal_mode = WAL;

-- 设置同步模式
PRAGMA synchronous = NORMAL;

-- 设置缓存大小
PRAGMA cache_size = -64000; -- 64MB

-- 设置临时文件存储位置
PRAGMA temp_store = MEMORY;
```

#### 索引优化
```sql
-- 用户表索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);

-- 项目表索引
CREATE INDEX idx_projects_owner ON projects(owner_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_key ON projects(project_key);

-- 任务表索引
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_assignee ON tasks(assignee_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_parent ON tasks(parent_id);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);

-- 项目成员表索引
CREATE INDEX idx_project_members_project ON project_members(project_id);
CREATE INDEX idx_project_members_user ON project_members(user_id);

-- 工时记录表索引
CREATE INDEX idx_time_entries_task ON time_entries(task_id);
CREATE INDEX idx_time_entries_user ON time_entries(user_id);
CREATE INDEX idx_time_entries_date ON time_entries(date);
```

### 3.4 SQLite使用建议和注意事项

#### 优势
- **轻量级部署**: 无需安装和配置数据库服务器
- **零配置**: 单文件数据库，部署简单
- **高性能**: 本地文件访问，无网络延迟
- **事务支持**: 完整的ACID事务支持
- **跨平台**: 支持所有主流操作系统

#### 限制和解决方案
- **并发写入限制**: 使用WAL模式提高并发性能
- **数据库大小限制**: 适用于中小型项目（<100GB）
- **网络共享**: 不支持网络访问，但可通过API层实现
- **备份策略**: 定期复制数据库文件进行备份

#### 性能优化建议
```javascript
// Prisma SQLite配置优化
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: 'file:./data/projecthub.db?connection_limit=1&pool_timeout=20&socket_timeout=60'
    }
  }
});

// 数据库连接优化
const optimizeDatabase = async () => {
  // 启用WAL模式
  await prisma.$executeRaw`PRAGMA journal_mode = WAL;`;
  
  // 设置缓存大小
  await prisma.$executeRaw`PRAGMA cache_size = -64000;`;
  
  // 设置同步模式
  await prisma.$executeRaw`PRAGMA synchronous = NORMAL;`;
  
  // 启用外键约束
  await prisma.$executeRaw`PRAGMA foreign_keys = ON;`;
};
```

#### 数据库维护
```javascript
// 定期维护任务
const maintenanceTask = async () => {
  // 数据库空间整理
  await prisma.$executeRaw`VACUUM;`;
  
  // 重新分析统计信息
  await prisma.$executeRaw`ANALYZE;`;
  
  // 检查数据库完整性
  const result = await prisma.$executeRaw`PRAGMA integrity_check;`;
  console.log('数据库完整性检查:', result);
};

// 每天执行一次维护
setInterval(maintenanceTask, 24 * 60 * 60 * 1000);
```

#### 备份策略
```javascript
// 数据库备份功能
const backupDatabase = async () => {
  const fs = require('fs').promises;
  const path = require('path');
  
  const dbPath = './data/projecthub.db';
  const backupDir = './backups';
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = path.join(backupDir, `projecthub-${timestamp}.db`);
  
  try {
    // 创建备份目录
    await fs.mkdir(backupDir, { recursive: true });
    
    // 复制数据库文件
    await fs.copyFile(dbPath, backupPath);
    
    console.log(`数据库备份成功: ${backupPath}`);
    
    // 清理老旧备份（保留最近30天）
    await cleanOldBackups(backupDir, 30);
  } catch (error) {
    console.error('数据库备份失败:', error);
  }
};

// 每天凌晨2点执行备份
const schedule = require('node-cron');
schedule.schedule('0 2 * * *', backupDatabase);
```

## 4. API设计

### 4.1 API设计原则
- 遵循RESTful设计规范
- 使用统一的响应格式
- 实现API版本控制
- 提供完整的错误处理
- 支持分页和过滤

### 4.2 核心API接口

#### 项目管理API
```typescript
// 项目列表
GET /api/v1/projects
Query: page, limit, status, search

// 创建项目
POST /api/v1/projects
Body: { name, description, projectKey, startDate, endDate }

// 获取项目详情
GET /api/v1/projects/:id

// 更新项目
PUT /api/v1/projects/:id

// 删除项目
DELETE /api/v1/projects/:id
```

#### 任务管理API
```typescript
// 任务列表
GET /api/v1/projects/:projectId/tasks
Query: page, limit, status, assignee, priority

// 创建任务
POST /api/v1/projects/:projectId/tasks
Body: { title, description, type, priority, assigneeId, dueDate }

// 获取任务详情
GET /api/v1/tasks/:id

// 更新任务
PUT /api/v1/tasks/:id

// 删除任务
DELETE /api/v1/tasks/:id
```

### 4.3 响应格式标准
```typescript
// 成功响应
{
  "success": true,
  "data": {},
  "message": "操作成功",
  "timestamp": "2023-12-07T10:00:00Z"
}

// 错误响应
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "输入数据验证失败"
  },
  "timestamp": "2023-12-07T10:00:00Z"
}
```

## 5. 核心功能设计

### 5.1 项目管理功能

#### 项目创建流程
1. 填写基本信息（名称、描述、项目键）
2. 设置时间范围和里程碑
3. 添加团队成员和角色分配
4. 配置项目权限和可见性

#### 项目模板系统
```typescript
interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  taskTemplates: TaskTemplate[];
  milestoneTemplates: MilestoneTemplate[];
}
```

### 5.2 任务管理功能

#### 任务生命周期
```mermaid
graph LR
    A[新建] --> B[待处理]
    B --> C[进行中]
    C --> D[待审核]
    D --> E[已完成]
    D --> C
    C --> F[暂停]
    F --> C
    B --> G[已取消]
```

#### 任务类型定义
- **故事 (Story)**: 用户故事或功能需求
- **任务 (Task)**: 具体的工作项
- **缺陷 (Bug)**: 问题修复
- **史诗 (Epic)**: 大型功能集合
- **子任务 (Subtask)**: 任务分解后的子项

### 5.3 甘特图功能

#### 甘特图特性
- 任务时间条可视化
- 依赖关系连线
- 关键路径计算和高亮
- 里程碑标记
- 进度百分比显示
- 基线对比功能

#### 甘特图交互
- 拖拽调整任务时间
- 拖拽创建依赖关系
- 双击编辑任务
- 缩放时间轴
- 导出为图片/PDF

### 5.4 看板管理

#### 看板配置
```typescript
interface KanbanBoard {
  id: string;
  name: string;
  projectId: string;
  columns: KanbanColumn[];
  filters: TaskFilter[];
}

interface KanbanColumn {
  id: string;
  name: string;
  statusMapping: string[];
  wipLimit?: number;
  position: number;
}
```

#### 看板功能
- 自定义列和泳道
- WIP限制设置
- 卡片拖拽移动
- 快速编辑模式
- 批量操作
- 筛选和搜索

### 5.5 工时跟踪

#### 工时记录方式
- 手动记录工时
- 计时器功能
- 批量导入工时
- 移动端工时记录

#### 工时分析
- 个人工时统计
- 项目工时分析
- 任务工时对比
- 效率分析报表

## 6. 前端界面设计

### 6.1 页面结构设计

#### 主要页面布局
```mermaid
graph TB
    A[主布局 MainLayout] --> B[侧边导航 Sidebar]
    A --> C[顶部导航 Header]
    A --> D[内容区域 Content]
    
    D --> E[项目概览 Dashboard]
    D --> F[项目列表 ProjectList]
    D --> G[项目详情 ProjectDetail]
    D --> H[任务看板 TaskBoard]
    D --> I[甘特图 GanttChart]
    D --> J[报表分析 Reports]
```

#### 核心组件设计

##### 1. 项目概览页面
- 项目统计卡片
- 最近活动时间线
- 待办任务列表
- 进度图表
- 即将到期的里程碑

##### 2. 项目列表页面
- 项目卡片网格视图
- 列表视图切换
- 搜索和过滤功能
- 创建项目按钮

##### 3. 任务看板
- 可拖拽的任务卡片
- 状态列（待办、进行中、已完成）
- 快速创建任务
- 任务筛选和搜索

##### 4. 甘特图视图
- 时间轴导航
- 任务依赖关系线
- 里程碑标记
- 关键路径高亮
- 拖拽调整任务时间

### 6.2 响应式设计
- 支持桌面端（1200px+）
- 平板端适配（768px-1199px）
- 移动端适配（<768px）
- 使用CSS Grid和Flexbox布局

## 7. 权限和安全设计

### 7.1 角色权限系统

#### 系统角色
- **系统管理员**: 全局系统管理权限
- **项目管理员**: 项目创建和管理权限
- **项目经理**: 单个项目完全管理权限
- **开发人员**: 任务执行和更新权限
- **观察者**: 只读权限

### 7.2 安全措施

#### 认证安全
- JWT令牌认证
- 双因素认证（2FA）
- 密码强度策略
- 会话管理和超时
- OAuth 2.0集成

#### 数据安全
- 数据加密存储
- HTTPS强制传输
- SQL注入防护
- XSS攻击防护
- CSRF保护
- 请求限流

## 8. 开发计划和总结

### 8.1 开发阶段划分

#### 第一阶段：基础功能（4周）
- [ ] 项目初始化和基础架构搭建
- [ ] SQLite数据库设计和初始化
- [ ] 用户认证和权限系统
- [ ] 项目基本CRUD功能
- [ ] 任务基本CRUD功能
- [ ] 基础UI界面实现

#### 第二阶段：核心功能（6周）
- [ ] 任务看板功能
- [ ] 基础甘特图实现
- [ ] 工时跟踪功能
- [ ] 项目成员管理
- [ ] 基础报表功能

#### 第三阶段：高级功能（4周）
- [ ] 高级甘特图功能（依赖、关键路径）
- [ ] 里程碑管理
- [ ] 文件管理系统
- [ ] 通知系统
- [ ] 移动端适配

#### 第四阶段：优化和完善（2周）
- [ ] 性能优化和SQLite调优
- [ ] 数据库备份和恢复策略
- [ ] 安全加固
- [ ] 测试完善
- [ ] 文档编写
- [ ] 部署上线

### 8.2 技术风险评估

#### 高风险项
- 甘特图复杂交互实现
- 大数据量性能优化
- 实时协作功能

#### 缓解措施
- 选择成熟的甘特图库
- 分阶段优化性能
- 使用WebSocket实现实时更新

### 8.3 总结

ProjectHub项目计划管理系统将提供一个现代化、功能完整的项目管理解决方案。通过合理的架构设计、丰富的功能特性和良好的用户体验，系统将能够满足中小型团队的项目管理需求。

#### 核心优势
1. **现代化技术栈**: 采用最新的前后端技术，确保系统的先进性和可维护性
2. **完整的功能覆盖**: 从项目规划到任务执行，全面覆盖项目管理生命周期
3. **直观的用户界面**: 采用现代化的UI设计，提供良好的用户体验
4. **强大的甘特图功能**: 支持复杂的项目计划和进度跟踪
5. **灵活的权限管理**: 支持多角色和细粒度权限控制

该设计文档为项目开发提供了全面的指导，包括技术架构、数据库设计、API接口、前端组件和安全设计等各个方面。
```