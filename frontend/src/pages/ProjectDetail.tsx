import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Tabs, 
  Progress, 
  Avatar, 
  Button, 
  Typography, 
  Tag, 
  List,
  Space,
  Statistic,
  Timeline,
} from 'antd';
import {
  ProjectOutlined,
  UserOutlined,
  CalendarOutlined,
  BarChartOutlined,
  SettingOutlined,
  PlusOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  FlagOutlined,
  FolderOutlined,
} from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const ProjectDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // 模拟项目数据
  const project = {
    id: id,
    name: '项目管理系统',
    description: '基于React和NestJS的现代化项目管理平台，支持任务管理、团队协作、甘特图等功能',
    progress: 65,
    status: 'active',
    startDate: '2024-10-01',
    endDate: '2024-12-31',
    owner: '张三',
    memberCount: 8,
    taskCount: 24,
    completedTasks: 16,
  };

  const members = [
    { id: '1', name: '张三', role: '项目经理', avatar: '', email: 'zhangsan@example.com' },
    { id: '2', name: '李四', role: '前端开发', avatar: '', email: 'lisi@example.com' },
    { id: '3', name: '王五', role: '后端开发', avatar: '', email: 'wangwu@example.com' },
    { id: '4', name: '赵六', role: 'UI设计师', avatar: '', email: 'zhaoliu@example.com' },
  ];

  const recentActivities = [
    { 
      id: '1', 
      type: 'task_completed', 
      title: '完成了任务"用户认证功能"',
      user: '李四',
      time: '2小时前',
      icon: <CheckCircleOutlined className="text-green-500" />
    },
    { 
      id: '2', 
      type: 'task_created', 
      title: '创建了新任务"数据库优化"',
      user: '张三',
      time: '4小时前',
      icon: <PlusOutlined className="text-blue-500" />
    },
    { 
      id: '3', 
      type: 'member_joined', 
      title: '王五加入了项目',
      user: '系统',
      time: '1天前',
      icon: <UserOutlined className="text-purple-500" />
    },
  ];

  const taskStats = [
    { label: '待办', count: 4, color: '#faad14' },
    { label: '进行中', count: 4, color: '#1890ff' },
    { label: '已完成', count: 16, color: '#52c41a' },
  ];

  return (
    // 添加 h-full 和 flex flex-col 类来确保正确的布局
    <div className="h-full flex flex-col">
      {/* 项目头部信息 */}
      <Card className="mb-6">
        <Row gutter={[24, 24]} align="middle">
          <Col flex="auto">
            <div className="flex items-center mb-2">
              <Avatar 
                size={48} 
                icon={<ProjectOutlined />} 
                className="bg-blue-500 mr-4"
              />
              <div>
                <Title level={2} className="mb-0">{project.name}</Title>
                <Text type="secondary">{project.description}</Text>
              </div>
            </div>
          </Col>
          <Col>
            <Space>
              <Button 
                type="primary" 
                icon={<BarChartOutlined />}
                onClick={() => navigate(`/projects/${id}/board`)}
              >
                任务看板
              </Button>
              <Button 
                icon={<CalendarOutlined />}
                onClick={() => navigate(`/projects/${id}/gantt`)}
              >
                甘特图
              </Button>
              <Button 
                icon={<FlagOutlined />}
                onClick={() => navigate(`/projects/${id}/milestones`)}
              >
                里程碑
              </Button>
              <Button 
                icon={<FolderOutlined />}
                onClick={() => navigate(`/projects/${id}/files`)}
              >
                文件
              </Button>
              <Button icon={<SettingOutlined />}>
                项目设置
              </Button>
            </Space>
          </Col>
        </Row>

        <Row gutter={[16, 16]} className="mt-4">
          <Col xs={24} sm={8}>
            <div className="text-center">
              <Progress
                type="circle"
                percent={project.progress}
                width={80}
                strokeColor="#52c41a"
              />
              <div className="mt-2">
                <Text strong>项目进度</Text>
              </div>
            </div>
          </Col>
          <Col xs={24} sm={16}>
            <Row gutter={[16, 16]}>
              <Col span={8}>
                <Statistic
                  title="项目状态"
                  value="进行中"
                  valueStyle={{ color: '#52c41a' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="团队成员"
                  value={project.memberCount}
                  suffix="人"
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="总任务数"
                  value={project.taskCount}
                  suffix="个"
                />
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>

      {/* 标签页内容 */}
      {/* 添加 flex-grow 和 overflow-hidden 类来确保正确的滚动行为 */}
      <div className="flex-grow overflow-hidden">
        <Tabs activeKey={activeTab} onChange={setActiveTab} className="h-full flex flex-col">
          <TabPane tab="项目概览" key="overview" className="h-full">
            <div className="h-full overflow-auto">
              <Row gutter={[16, 16]}>
                <Col xs={24} lg={16}>
                  <Card title="任务统计" className="mb-4">
                    <Row gutter={[16, 16]}>
                      {taskStats.map((stat, index) => (
                        <Col span={8} key={index}>
                          <div className="text-center">
                            <div 
                              className="text-2xl font-bold mb-1"
                              style={{ color: stat.color }}
                            >
                              {stat.count}
                            </div>
                            <Text type="secondary">{stat.label}</Text>
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Card>

                  <Card title="最近活动">
                    <Timeline>
                      {recentActivities.map((activity) => (
                        <Timeline.Item 
                          key={activity.id}
                          dot={activity.icon}
                        >
                          <div>
                            <Text strong>{activity.title}</Text>
                            <br />
                            <Text type="secondary" className="text-sm">
                              {activity.user} · {activity.time}
                            </Text>
                          </div>
                        </Timeline.Item>
                      ))}
                    </Timeline>
                  </Card>
                </Col>

                <Col xs={24} lg={8}>
                  <Card title="项目信息" className="mb-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Text type="secondary">项目负责人</Text>
                        <Text>{project.owner}</Text>
                      </div>
                      <div className="flex justify-between">
                        <Text type="secondary">开始日期</Text>
                        <Text>{project.startDate}</Text>
                      </div>
                      <div className="flex justify-between">
                        <Text type="secondary">结束日期</Text>
                        <Text>{project.endDate}</Text>
                      </div>
                      <div className="flex justify-between">
                        <Text type="secondary">项目状态</Text>
                        <Tag color="processing">进行中</Tag>
                      </div>
                    </div>
                  </Card>

                  <Card title="团队成员">
                    <List
                      itemLayout="horizontal"
                      dataSource={members}
                      renderItem={(member) => (
                        <List.Item>
                          <List.Item.Meta
                            avatar={<Avatar icon={<UserOutlined />} />}
                            title={member.name}
                            description={member.role}
                          />
                        </List.Item>
                      )}
                    />
                    <Button 
                      type="dashed" 
                      block 
                      icon={<PlusOutlined />}
                      className="mt-4"
                      onClick={() => navigate(`/projects/${id}/members`)}
                    >
                      邀请成员
                    </Button>
                  </Card>
                </Col>
              </Row>
            </div>
          </TabPane>

          <TabPane tab="任务管理" key="tasks" className="h-full">
            <div className="h-full overflow-auto">
              <div className="text-center py-12">
                <ClockCircleOutlined className="text-6xl text-gray-300 mb-4" />
                <Title level={4} type="secondary">任务管理功能开发中</Title>
                <Text type="secondary">此功能将在后续版本中提供</Text>
              </div>
            </div>
          </TabPane>

          <TabPane tab={
            <span>
              <TeamOutlined />
              成员管理
            </span>
          } key="members" className="h-full">
            <div className="h-full overflow-auto">
              <div className="text-center py-12">
                <TeamOutlined className="text-6xl text-gray-300 mb-4" />
                <Title level={4} type="secondary">成员管理功能开发中</Title>
                <Text type="secondary">此功能将在后续版本中提供</Text>
                <div className="mt-4">
                  <Button 
                    type="primary" 
                    onClick={() => navigate(`/projects/${id}/members`)}
                  >
                    前往成员管理
                  </Button>
                </div>
              </div>
            </div>
          </TabPane>

          <TabPane tab="文件管理" key="files" className="h-full">
            <div className="h-full overflow-auto">
              <div className="text-center py-12">
                <FolderOutlined className="text-6xl text-gray-300 mb-4" />
                <Title level={4} type="secondary">文件管理功能开发中</Title>
                <Text type="secondary">此功能将在后续版本中提供</Text>
                <div className="mt-4">
                  <Button 
                    type="primary" 
                    onClick={() => navigate(`/projects/${id}/files`)}
                  >
                    前往文件管理
                  </Button>
                </div>
              </div>
            </div>
          </TabPane>

          <TabPane tab="项目设置" key="settings" className="h-full">
            <div className="h-full overflow-auto">
              <div className="text-center py-12">
                <SettingOutlined className="text-6xl text-gray-300 mb-4" />
                <Title level={4} type="secondary">项目设置功能开发中</Title>
                <Text type="secondary">此功能将在后续版本中提供</Text>
              </div>
            </div>
          </TabPane>
        </Tabs>
      </div>
    </div>
  );
};

export default ProjectDetail;