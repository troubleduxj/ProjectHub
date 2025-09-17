// 用户相关类型定义
export interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  avatarUrl?: string;
  role: 'admin' | 'project_manager' | 'developer' | 'viewer';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// 项目相关类型定义
export interface Project {
  id: string;
  name: string;
  description?: string;
  projectKey: string;
  status: 'active' | 'inactive' | 'completed' | 'archived';
  startDate?: string;
  endDate?: string;
  progress: number;
  ownerId: string;
  owner?: User;
  createdAt: string;
  updatedAt: string;
}

// 任务相关类型定义
export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: 'new' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  priority: 'low' | 'normal' | 'high' | 'critical';
  assigneeId?: string;
  assignee?: User;
  createdAt: string;
  updatedAt: string;
}

// API响应类型定义
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  timestamp: string;
}