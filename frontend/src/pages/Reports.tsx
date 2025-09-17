import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Select, 
  DatePicker, 
  Button, 
  Typography, 
  Space,
  Statistic,
  Progress,
} from 'antd';
import {
  BarChartOutlined,
  LineChartOutlined,
  PieChartOutlined,
  DownloadOutlined,
  PrinterOutlined,
  ReloadOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const Reports: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [dateRange, setDateRange] = useState<any>(null);

  // 模拟数据
  const projectStats = {
    totalProjects: 12,
    activeProjects: 8,
    completedProjects: 3,
    pausedProjects: 1,
  };

  const taskStats = {
    totalTasks: 156,
    completedTasks: 89,
    inProgressTasks: 45,
    pendingTasks: 22,
  };

  const memberStats = [
    { name: '张三', tasksCompleted: 24, efficiency: 92 },
    { name: '李四', tasksCompleted: 18, efficiency: 85 },
    { name: '王五', tasksCompleted: 22, efficiency: 88 },
    { name: '赵六', tasksCompleted: 15, efficiency: 78 },
  ];

  const projectProgress = [
    { name: '项目管理系统', progress: 65, status: 'active' },
    { name: '客户管理系统', progress: 82, status: 'active' },
    { name: '库存管理系统', progress: 45, status: 'active' },
    { name: '财务管理系统', progress: 100, status: 'completed' },
  ];

  return (
    // 添加 h-full 和 flex flex-col 类来确保正确的布局
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>报表分析</Title>
          <Text type="secondary">项目和团队绩效数据分析</Text>
        </div>
        <Space>
          <Button icon={<ReloadOutlined />}>
            刷新数据
          </Button>
          <Button icon={<PrinterOutlined />}>
            打印报表
          </Button>
          <Button icon={<DownloadOutlined />}>
            导出报表
          </Button>
        </Space>
      </div>

      {/* 筛选器 */}
      <Card className="mb-6">
        <Space size="middle" wrap>
          <Select
            placeholder="选择项目"
            value={selectedProject}
            onChange={setSelectedProject}
            style={{ width: 200 }}
          >
            <Option value="all">全部项目</Option>
            <Option value="1">项目管理系统</Option>
            <Option value="2">客户管理系统</Option>
            <Option value="3">库存管理系统</Option>
          </Select>
          
          <RangePicker
            value={dateRange}
            onChange={setDateRange}
            placeholder={['开始日期', '结束日期']}
          />
          
          <Button type="primary">生成报表</Button>
        </Space>
      </Card>

      {/* 项目统计概览 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总项目数"
              value={projectStats.totalProjects}
              prefix={<BarChartOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="进行中项目"
              value={projectStats.activeProjects}
              prefix={<LineChartOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="已完成项目"
              value={projectStats.completedProjects}
              prefix={<PieChartOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="暂停项目"
              value={projectStats.pausedProjects}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      {/* 添加 flex-grow 和 overflow-hidden 类来确保正确的滚动行为 */}
      <div className="flex-grow overflow-hidden">
        <div className="h-full overflow-auto">
          <Row gutter={[16, 16]} className="mb-6">
            {/* 任务完成情况 */}
            <Col xs={24} lg={12}>
              <Card title="任务完成情况">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>总任务数</span>
                    <span className="font-bold text-lg">{taskStats.totalTasks}</span>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span>已完成</span>
                      <span>{taskStats.completedTasks}</span>
                    </div>
                    <Progress 
                      percent={Math.round((taskStats.completedTasks / taskStats.totalTasks) * 100)} 
                      strokeColor="#52c41a"
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span>进行中</span>
                      <span>{taskStats.inProgressTasks}</span>
                    </div>
                    <Progress 
                      percent={Math.round((taskStats.inProgressTasks / taskStats.totalTasks) * 100)} 
                      strokeColor="#1890ff"
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span>待处理</span>
                      <span>{taskStats.pendingTasks}</span>
                    </div>
                    <Progress 
                      percent={Math.round((taskStats.pendingTasks / taskStats.totalTasks) * 100)} 
                      strokeColor="#faad14"
                    />
                  </div>
                </div>
              </Card>
            </Col>

            {/* 团队效率分析 */}
            <Col xs={24} lg={12}>
              <Card title="团队效率分析">
                <div className="space-y-4">
                  {memberStats.map((member, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{member.name}</span>
                        <span className="text-sm text-gray-500">
                          {member.tasksCompleted} 个任务 | {member.efficiency}% 效率
                        </span>
                      </div>
                      <Progress 
                        percent={member.efficiency} 
                        strokeColor={member.efficiency >= 90 ? '#52c41a' : 
                                   member.efficiency >= 80 ? '#1890ff' : '#faad14'}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
          </Row>

          {/* 项目进度详情 */}
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card title="项目进度详情">
                <div className="space-y-6">
                  {projectProgress.map((project, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <div>
                          <span className="font-medium text-lg">{project.name}</span>
                          <span className={`ml-3 px-2 py-1 rounded text-xs ${
                            project.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {project.status === 'completed' ? '已完成' : '进行中'}
                          </span>
                        </div>
                        <span className="text-xl font-bold">{project.progress}%</span>
                      </div>
                      <Progress 
                        percent={project.progress} 
                        strokeColor={project.status === 'completed' ? '#52c41a' : '#1890ff'}
                        trailColor="#f0f0f0"
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </Col>
          </Row>

          {/* 图表占位符 */}
          <Row gutter={[16, 16]} className="mt-6">
            <Col xs={24} lg={12}>
              <Card title="任务趋势图">
                <div className="text-center py-12">
                  <LineChartOutlined className="text-6xl text-gray-300 mb-4" />
                  <Title level={4} type="secondary">图表组件开发中</Title>
                  <Text type="secondary">将显示任务完成趋势</Text>
                </div>
              </Card>
            </Col>
            
            <Col xs={24} lg={12}>
              <Card title="项目分布图">
                <div className="text-center py-12">
                  <PieChartOutlined className="text-6xl text-gray-300 mb-4" />
                  <Title level={4} type="secondary">图表组件开发中</Title>
                  <Text type="secondary">将显示项目状态分布</Text>
                </div>
              </Card>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default Reports;