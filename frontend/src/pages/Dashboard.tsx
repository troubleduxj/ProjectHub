import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Statistic, 
  Typography, 
  Button, 
  List,
  Avatar,
  Space,
  Tabs,
  Dropdown,
  Menu,
  Badge
} from 'antd';
import {
  PlusOutlined,
  ProjectOutlined,
  CalendarOutlined,
  BarChartOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  BellOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  UserOutlined,
  MoreOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // 模拟统计数据
  const stats = [
    { title: '进行中的项目', value: 5, icon: <ProjectOutlined />, color: '#52c41a' },
    { title: '待办任务', value: 12, icon: <CalendarOutlined />, color: '#faad14' },
    { title: '团队成员', value: 8, icon: <TeamOutlined />, color: '#1890ff' },
    { title: '本周工时', value: 24, suffix: 'h', icon: <ClockCircleOutlined />, color: '#722ed1' },
  ];

  // 模拟项目数据
  const projects = [
    { id: 1, name: '项目管理系统', progress: 65, status: 'active', dueDate: '2024-12-31' },
    { id: 2, name: '客户关系管理', progress: 30, status: 'active', dueDate: '2025-03-15' },
    { id: 3, name: '电商平台开发', progress: 80, status: 'active', dueDate: '2025-01-30' },
  ];

  // 模拟任务数据
  const tasks = [
    { id: 1, title: '用户认证功能', project: '项目管理系统', priority: 'high', dueDate: '2024-12-15' },
    { id: 2, title: '数据库设计', project: '客户关系管理', priority: 'normal', dueDate: '2024-12-20' },
    { id: 3, title: 'API接口开发', project: '项目管理系统', priority: 'high', dueDate: '2024-12-10' },
    { id: 4, title: 'UI界面设计', project: '电商平台开发', priority: 'normal', dueDate: '2024-12-25' },
  ];

  // 模拟活动数据
  const activities = [
    { id: 1, user: '张三', action: '完成了任务', target: '用户认证功能', time: '2小时前' },
    { id: 2, user: '李四', action: '创建了项目', target: '客户关系管理', time: '4小时前' },
    { id: 3, user: '王五', action: '更新了任务', target: '数据库设计', time: '1天前' },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red';
      case 'normal': return 'orange';
      default: return 'default';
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
          <Title level={2}>仪表盘</Title>
          <Text type="secondary">欢迎回来！这里是您的项目概览。</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} className="mt-4 md:mt-0">
          创建项目
        </Button>
      </div>

      {/* 统计卡片 - 响应式网格 */}
      <Row gutter={[16, 16]} className="mb-6">
        {stats.map((stat, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                suffix={stat.suffix}
                prefix={stat.icon}
                valueStyle={{ color: stat.color }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* 标签页内容 */}
      <div className="flex-grow overflow-hidden">
        <Tabs activeKey={activeTab} onChange={setActiveTab} className="h-full flex flex-col">
          <TabPane tab="概览" key="overview" className="h-full">
            <div className="h-full overflow-auto">
              <Row gutter={[16, 16]}>
                {/* 项目列表 - 在移动端占满宽度，在桌面端占2/3宽度 */}
                <Col xs={24} lg={16}>
                  <Card 
                    title="我的项目" 
                    extra={
                      <Dropdown overlay={menu} trigger={['click']}>
                        <Button icon={<MoreOutlined />} type="text" />
                      </Dropdown>
                    }
                  >
                    <List
                      itemLayout="horizontal"
                      dataSource={projects}
                      renderItem={project => (
                        <List.Item>
                          <List.Item.Meta
                            avatar={<Avatar icon={<ProjectOutlined />} />}
                            title={project.name}
                            description={`截止日期: ${project.dueDate}`}
                          />
                          <div className="flex items-center">
                            <Text className="mr-4">{project.progress}%</Text>
                            <Button size="small">查看</Button>
                          </div>
                        </List.Item>
                      )}
                    />
                  </Card>
                </Col>

                {/* 活动列表 - 在移动端占满宽度，在桌面端占1/3宽度 */}
                <Col xs={24} lg={8}>
                  <Card title="最近活动">
                    <List
                      itemLayout="horizontal"
                      dataSource={activities}
                      renderItem={activity => (
                        <List.Item>
                          <List.Item.Meta
                            avatar={<Avatar icon={<UserOutlined />} />}
                            title={`${activity.user} ${activity.action}`}
                            description={
                              <div>
                                <Text strong>{activity.target}</Text>
                                <br />
                                <Text type="secondary">{activity.time}</Text>
                              </div>
                            }
                          />
                        </List.Item>
                      )}
                    />
                  </Card>
                </Col>
              </Row>
            </div>
          </TabPane>

          <TabPane tab="任务" key="tasks" className="h-full">
            <div className="h-full overflow-auto">
              <Card 
                title="我的任务" 
                extra={
                  <Dropdown overlay={menu} trigger={['click']}>
                    <Button icon={<MoreOutlined />} type="text" />
                  </Dropdown>
                }
              >
                <List
                  itemLayout="horizontal"
                  dataSource={tasks}
                  renderItem={task => (
                    <List.Item
                      actions={[
                        <Badge color={getPriorityColor(task.priority)} text={task.priority === 'high' ? '高优先级' : '普通'} />,
                        <Button size="small">开始</Button>
                      ]}
                    >
                      <List.Item.Meta
                        avatar={<Avatar icon={<CalendarOutlined />} />}
                        title={task.title}
                        description={`项目: ${task.project} | 截止日期: ${task.dueDate}`}
                      />
                    </List.Item>
                  )}
                />
              </Card>
            </div>
          </TabPane>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;