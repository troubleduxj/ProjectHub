import React, { useState } from 'react';
import { Card, Button, Typography, Tag, Avatar, Modal, Form, Input, Select, DatePicker } from 'antd';
import { PlusOutlined, UserOutlined, CalendarOutlined, FlagOutlined } from '@ant-design/icons';
import { useParams } from 'react-router-dom';

const { Title, Text } = Typography;
const { Option } = Select;

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'low' | 'normal' | 'high' | 'critical';
  assignee: string;
  dueDate?: string;
  tags: string[];
}

const TaskBoard: React.FC = () => {
  const { id } = useParams();
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: '用户认证功能实现',
      description: '实现JWT认证和权限管理系统',
      status: 'in_progress',
      priority: 'high',
      assignee: '李四',
      dueDate: '2024-12-15',
      tags: ['后端', '认证'],
    },
    {
      id: '2',
      title: '数据库设计',
      description: '设计SQLite数据库表结构',
      status: 'done',
      priority: 'normal',
      assignee: '张三',
      dueDate: '2024-12-10',
      tags: ['数据库'],
    },
    {
      id: '3',
      title: '前端界面设计',
      description: '设计项目管理界面原型',
      status: 'review',
      priority: 'normal',
      assignee: '王五',
      dueDate: '2024-12-20',
      tags: ['前端', 'UI'],
    },
    {
      id: '4',
      title: 'API接口开发',
      description: '开发项目管理相关API接口',
      status: 'todo',
      priority: 'high',
      assignee: '赵六',
      tags: ['后端', 'API'],
    },
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    { key: 'todo', title: '待办', status: 'todo' },
    { key: 'in_progress', title: '进行中', status: 'in_progress' },
    { key: 'review', title: '待审核', status: 'review' },
    { key: 'done', title: '已完成', status: 'done' },
  ];

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      low: 'green',
      normal: 'blue',
      high: 'orange',
      critical: 'red',
    };
    return colors[priority] || 'default';
  };

  const getPriorityText = (priority: string) => {
    const texts: Record<string, string> = {
      low: '低',
      normal: '普通',
      high: '高',
      critical: '紧急',
    };
    return texts[priority] || priority;
  };

  const handleCreateTask = () => {
    setIsModalVisible(true);
  };

  const handleSubmit = (values: any) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: values.title,
      description: values.description,
      status: 'todo',
      priority: values.priority,
      assignee: values.assignee,
      dueDate: values.dueDate?.format('YYYY-MM-DD'),
      tags: values.tags || [],
    };
    setTasks([...tasks, newTask]);
    setIsModalVisible(false);
    form.resetFields();
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>任务看板</Title>
          <Text type="secondary">拖拽任务卡片来更新任务状态</Text>
        </div>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={handleCreateTask}
        >
          创建任务
        </Button>
      </div>

      <div className="flex-grow overflow-hidden">
        <div className="h-full overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-full">
            {columns.map((column) => (
              <div key={column.key} className="kanban-column flex flex-col h-full">
                <div className="mb-4">
                  <div className="flex justify-between items-center">
                    <Title level={4} className="mb-0">{column.title}</Title>
                    <Tag>{getTasksByStatus(column.status).length}</Tag>
                  </div>
                </div>
                
                <div className="space-y-3 flex-grow overflow-auto">
                  {getTasksByStatus(column.status).map((task) => (
                    <Card 
                      key={task.id}
                      className="task-card cursor-pointer hover:shadow-md"
                      size="small"
                    >
                      <div className="mb-2">
                        <Title level={5} className="mb-1 line-clamp-2">
                          {task.title}
                        </Title>
                        <Text type="secondary" className="text-sm line-clamp-2">
                          {task.description}
                        </Text>
                      </div>

                      <div className="mb-3">
                        <div className="flex flex-wrap gap-1">
                          {task.tags.map((tag, index) => (
                            <Tag key={index}>{tag}</Tag>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Tag 
                            color={getPriorityColor(task.priority)}
                            icon={<FlagOutlined />}
                          >
                            {getPriorityText(task.priority)}
                          </Tag>
                        </div>
                        <div className="flex items-center gap-2">
                          {task.dueDate && (
                            <div className="flex items-center text-xs text-gray-500">
                              <CalendarOutlined className="mr-1" />
                              {task.dueDate}
                            </div>
                          )}
                          <Avatar size="small" icon={<UserOutlined />} />
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <Text className="text-xs text-gray-500">
                          负责人: {task.assignee}
                        </Text>
                      </div>
                    </Card>
                  ))}
                  
                  {/* 添加任务按钮 */}
                  <Button 
                    type="dashed" 
                    block 
                    icon={<PlusOutlined />}
                    onClick={handleCreateTask}
                    className="h-12"
                  >
                    添加任务
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 创建任务模态框 */}
      <Modal
        title="创建新任务"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText="创建"
        cancelText="取消"
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="任务标题"
            name="title"
            rules={[{ required: true, message: '请输入任务标题' }]}
          >
            <Input placeholder="请输入任务标题" />
          </Form.Item>
          
          <Form.Item
            label="任务描述"
            name="description"
          >
            <Input.TextArea 
              rows={3} 
              placeholder="请输入任务描述"
            />
          </Form.Item>
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label="优先级"
              name="priority"
              initialValue="normal"
            >
              <Select>
                <Option value="low">低优先级</Option>
                <Option value="normal">普通</Option>
                <Option value="high">高优先级</Option>
                <Option value="critical">紧急</Option>
              </Select>
            </Form.Item>
            
            <Form.Item
              label="负责人"
              name="assignee"
            >
              <Select placeholder="选择负责人">
                <Option value="张三">张三</Option>
                <Option value="李四">李四</Option>
                <Option value="王五">王五</Option>
                <Option value="赵六">赵六</Option>
              </Select>
            </Form.Item>
          </div>

          <Form.Item
            label="截止日期"
            name="dueDate"
          >
            <DatePicker className="w-full" />
          </Form.Item>

          <Form.Item
            label="标签"
            name="tags"
          >
            <Select
              mode="tags"
              placeholder="添加标签"
              options={[
                { value: '前端', label: '前端' },
                { value: '后端', label: '后端' },
                { value: 'UI', label: 'UI' },
                { value: '数据库', label: '数据库' },
                { value: 'API', label: 'API' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TaskBoard;