import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Input, 
  Select, 
  Tag, 
  Avatar, 
  Space, 
  Typography, 
  Card,
  Modal,
  Form,
  DatePicker,
  Dropdown,
  Menu,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  FilterOutlined,
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  MoreOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;
const { Item } = Menu;

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'new' | 'in_progress' | 'review' | 'completed' | 'cancelled';
  priority: 'low' | 'normal' | 'high' | 'critical';
  assignee: string;
  reporter: string;
  project: string;
  dueDate?: string;
  createdAt: string;
}

const TaskList: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const tasks: Task[] = [
    {
      id: '1',
      title: '用户认证功能实现',
      description: '实现JWT认证和权限管理系统',
      status: 'in_progress',
      priority: 'high',
      assignee: '李四',
      reporter: '张三',
      project: '项目管理系统',
      dueDate: '2024-12-15',
      createdAt: '2024-12-01',
    },
    {
      id: '2',
      title: '数据库设计优化',
      description: '优化SQLite数据库表结构和索引',
      status: 'completed',
      priority: 'normal',
      assignee: '王五',
      reporter: '张三',
      project: '项目管理系统',
      dueDate: '2024-12-10',
      createdAt: '2024-11-28',
    },
    {
      id: '3',
      title: '前端界面重构',
      description: '重构项目管理界面，提升用户体验',
      status: 'review',
      priority: 'normal',
      assignee: '赵六',
      reporter: '李四',
      project: '客户管理系统',
      dueDate: '2024-12-20',
      createdAt: '2024-12-03',
    },
    {
      id: '4',
      title: '性能监控系统',
      description: '添加系统性能监控和报警功能',
      status: 'new',
      priority: 'low',
      assignee: '钱七',
      reporter: '王五',
      project: '库存管理系统',
      createdAt: '2024-12-05',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: 'default',
      in_progress: 'processing',
      review: 'warning',
      completed: 'success',
      cancelled: 'error',
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      new: '新建',
      in_progress: '进行中',
      review: '待审核',
      completed: '已完成',
      cancelled: '已取消',
    };
    return texts[status] || status;
  };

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

  const getTaskActions = (record: Task) => (
    <Menu>
      <Item key="view" icon={<EyeOutlined />}>
        查看详情
      </Item>
      <Item key="edit" icon={<EditOutlined />}>
        编辑任务
      </Item>
      <Menu.Divider />
      <Item key="delete" icon={<DeleteOutlined />} danger>
        删除任务
      </Item>
    </Menu>
  );

  const columns = [
    {
      title: '任务标题',
      dataIndex: 'title',
      key: 'title',
      width: 250,
      render: (text: string, record: Task) => (
        <div>
          <div className="font-medium text-gray-900">{text}</div>
          <div className="text-sm text-gray-500 line-clamp-1">
            {record.description}
          </div>
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {getStatusText(status)}
        </Tag>
      ),
    },
    {
      title: '优先级',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      render: (priority: string) => (
        <Tag color={getPriorityColor(priority)}>
          {getPriorityText(priority)}
        </Tag>
      ),
    },
    {
      title: '负责人',
      dataIndex: 'assignee',
      key: 'assignee',
      width: 120,
      render: (assignee: string) => (
        <div className="flex items-center">
          <Avatar size="small" icon={<UserOutlined />} className="mr-2" />
          <span>{assignee}</span>
        </div>
      ),
    },
    {
      title: '所属项目',
      dataIndex: 'project',
      key: 'project',
      width: 150,
      render: (project: string) => (
        <Text className="text-blue-600 cursor-pointer hover:underline">
          {project}
        </Text>
      ),
    },
    {
      title: '截止日期',
      dataIndex: 'dueDate',
      key: 'dueDate',
      width: 120,
      render: (dueDate: string) => (
        <span className={dueDate && new Date(dueDate) < new Date() ? 'text-red-500' : ''}>
          {dueDate || '未设置'}
        </span>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 120,
    },
    {
      title: '操作',
      key: 'action',
      width: 80,
      render: (_: any, record: Task) => (
        <Dropdown
          overlay={getTaskActions(record)}
          trigger={['click']}
        >
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchText.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleCreateTask = () => {
    setIsModalVisible(true);
  };

  const handleSubmit = (values: any) => {
    console.log('创建任务:', values);
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>任务管理</Title>
          <Text type="secondary">管理和跟踪所有任务的执行情况</Text>
        </div>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={handleCreateTask}
        >
          新建任务
        </Button>
      </div>

      {/* 搜索和筛选 */}
      <Card className="mb-6">
        <Space size="middle" wrap>
          <Search
            placeholder="搜索任务标题或描述"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
            prefix={<SearchOutlined />}
          />
          
          <Select
            placeholder="任务状态"
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 120 }}
            suffixIcon={<FilterOutlined />}
          >
            <Option value="all">全部状态</Option>
            <Option value="new">新建</Option>
            <Option value="in_progress">进行中</Option>
            <Option value="review">待审核</Option>
            <Option value="completed">已完成</Option>
            <Option value="cancelled">已取消</Option>
          </Select>
          
          <Select
            placeholder="优先级"
            value={priorityFilter}
            onChange={setPriorityFilter}
            style={{ width: 120 }}
          >
            <Option value="all">全部优先级</Option>
            <Option value="critical">紧急</Option>
            <Option value="high">高</Option>
            <Option value="normal">普通</Option>
            <Option value="low">低</Option>
          </Select>
        </Space>
      </Card>

      {/* 任务表格 */}
      <div className="flex-grow overflow-hidden">
        <Card className="h-full flex flex-col">
          <div className="flex-grow overflow-auto">
            <Table
              columns={columns}
              dataSource={filteredTasks}
              rowKey="id"
              pagination={{
                total: filteredTasks.length,
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total) => `共 ${total} 个任务`,
              }}
              scroll={{ x: 1200 }}
            />
          </div>
        </Card>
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

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label="所属项目"
              name="project"
              rules={[{ required: true, message: '请选择所属项目' }]}
            >
              <Select placeholder="选择项目">
                <Option value="项目管理系统">项目管理系统</Option>
                <Option value="客户管理系统">客户管理系统</Option>
                <Option value="库存管理系统">库存管理系统</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="截止日期"
              name="dueDate"
            >
              <DatePicker className="w-full" />
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default TaskList;