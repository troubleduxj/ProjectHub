import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Typography, 
  Button, 
  List,
  Avatar,
  Space,
  Tag,
  Input,
  Select,
  Dropdown,
  Menu,
  Pagination,
  Empty
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  ProjectOutlined,
  UserOutlined,
  CalendarOutlined,
  BarChartOutlined,
  MoreOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

const ProjectList: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  // 模拟项目数据
  const projects = [
    { 
      id: 1, 
      name: '项目管理系统', 
      description: '基于React和NestJS的现代化项目管理平台', 
      progress: 65, 
      status: 'active', 
      priority: 'high',
      startDate: '2024-10-01',
      endDate: '2024-12-31',
      members: 8,
      owner: '张三'
    },
    { 
      id: 2, 
      name: '客户关系管理', 
      description: '企业级CRM系统开发', 
      progress: 30, 
      status: 'active', 
      priority: 'normal',
      startDate: '2024-11-01',
      endDate: '2025-03-15',
      members: 5,
      owner: '李四'
    },
    { 
      id: 3, 
      name: '电商平台开发', 
      description: '全功能电商解决方案', 
      progress: 80, 
      status: 'active', 
      priority: 'high',
      startDate: '2024-09-01',
      endDate: '2025-01-30',
      members: 12,
      owner: '王五'
    },
    { 
      id: 4, 
      name: '移动应用开发', 
      description: '跨平台移动应用', 
      progress: 15, 
      status: 'paused', 
      priority: 'low',
      startDate: '2024-12-01',
      endDate: '2025-06-30',
      members: 6,
      owner: '赵六'
    },
    { 
      id: 5, 
      name: '数据分析平台', 
      description: '大数据分析和可视化平台', 
      progress: 45, 
      status: 'active', 
      priority: 'normal',
      startDate: '2024-10-15',
      endDate: '2025-04-15',
      members: 7,
      owner: '钱七'
    },
    { 
      id: 6, 
      name: '内部工具集', 
      description: '企业内部效率工具集合', 
      progress: 90, 
      status: 'completed', 
      priority: 'low',
      startDate: '2024-08-01',
      endDate: '2024-11-30',
      members: 3,
      owner: '孙八'
    },
  ];

  // 根据搜索和过滤条件筛选项目
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchText.toLowerCase()) || 
                         project.description.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // 分页数据
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'green';
      case 'paused': return 'orange';
      case 'completed': return 'blue';
      case 'cancelled': return 'red';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '进行中';
      case 'paused': return '已暂停';
      case 'completed': return '已完成';
      case 'cancelled': return '已取消';
      default: return status;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red';
      case 'normal': return 'orange';
      case 'low': return 'green';
      default: return 'default';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return '高';
      case 'normal': return '中';
      case 'low': return '低';
      default: return priority;
    }
  };

  const menu = (
    <Menu>
      <Menu.Item key="1" icon={<FilterOutlined />}>
        筛选
      </Menu.Item>
      <Menu.Item key="2" icon={<SortAscendingOutlined />}>
        排序
      </Menu.Item>
    </Menu>
  );

  return (
    <div className="h-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <Title level={2}>项目列表</Title>
          <Text type="secondary">管理您的所有项目</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} className="mt-4 md:mt-0">
          创建项目
        </Button>
      </div>

      {/* 搜索和筛选区域 - 响应式布局 */}
      <Card className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <Search
            placeholder="搜索项目..."
            allowClear
            enterButton={<SearchOutlined />}
            onSearch={setSearchText}
            className="flex-grow"
          />
          <Select
            placeholder="项目状态"
            value={statusFilter}
            onChange={setStatusFilter}
            className="w-full md:w-32"
          >
            <Option value="all">全部</Option>
            <Option value="active">进行中</Option>
            <Option value="paused">已暂停</Option>
            <Option value="completed">已完成</Option>
          </Select>
          <Dropdown overlay={menu} trigger={['click']}>
            <Button icon={<MoreOutlined />}>
              更多操作
            </Button>
          </Dropdown>
        </div>
      </Card>

      {/* 项目列表 */}
      <div className="flex-grow overflow-hidden">
        {paginatedProjects.length === 0 ? (
          <Card className="h-full flex items-center justify-center">
            <Empty description="暂无匹配的项目" />
          </Card>
        ) : (
          <>
            <List
              grid={{
                gutter: 16,
                xs: 1,
                sm: 1,
                md: 2,
                lg: 2,
                xl: 3,
                xxl: 3,
              }}
              dataSource={paginatedProjects}
              renderItem={project => (
                <List.Item>
                  <Card 
                    className="h-full"
                    actions={[
                      <Button type="text" icon={<EyeOutlined />}>查看</Button>,
                      <Button type="text" icon={<EditOutlined />}>编辑</Button>,
                      <Button type="text" icon={<DeleteOutlined />} danger>删除</Button>,
                    ]}
                  >
                    <div className="flex items-start mb-3">
                      <Avatar 
                        size={48} 
                        icon={<ProjectOutlined />} 
                        className="bg-blue-500 mr-3"
                      />
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <Text strong className="text-lg">{project.name}</Text>
                          <Tag color={getStatusColor(project.status)}>
                            {getStatusText(project.status)}
                          </Tag>
                        </div>
                        <Text type="secondary" className="text-sm">{project.description}</Text>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <Text type="secondary">进度</Text>
                        <Text>{project.progress}%</Text>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <Text type="secondary">优先级: </Text>
                        <Tag color={getPriorityColor(project.priority)}>
                          {getPriorityText(project.priority)}
                        </Tag>
                      </div>
                      <div>
                        <Text type="secondary">成员: </Text>
                        <Text>{project.members}人</Text>
                      </div>
                      <div>
                        <Text type="secondary">负责人: </Text>
                        <Text>{project.owner}</Text>
                      </div>
                      <div>
                        <Text type="secondary">截止: </Text>
                        <Text>{project.endDate}</Text>
                      </div>
                    </div>
                  </Card>
                </List.Item>
              )}
            />
            
            {/* 分页 */}
            <div className="flex justify-end mt-6">
              <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={filteredProjects.length}
                onChange={setCurrentPage}
                showSizeChanger={false}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProjectList;