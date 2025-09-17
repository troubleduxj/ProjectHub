import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Typography, 
  Button, 
  Space, 
  Row, 
  Col,
  Statistic,
  Tabs,
  Select,
  DatePicker,
  Table,
  Tag,
  Progress,
  Dropdown,
  Menu,
  message
} from 'antd';
import { 
  BarChartOutlined, 
  DownloadOutlined, 
  FilterOutlined,
  ProjectOutlined,
  UserOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CloseCircleOutlined,
  PieChartOutlined,
  LineChartOutlined
} from '@ant-design/icons';
import { useParams } from 'react-router-dom';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;
const { TabPane } = Tabs;

interface ProjectProgress {
  id: string;
  name: string;
  progress: number;
  status: string;
  tasks: number;
  completedTasks: number;
  overdueTasks: number;
}

interface TaskCompletion {
  date: string;
  completed: number;
  inProgress: number;
  todo: number;
}

interface TimeEntry {
  id: string;
  user: string;
  project: string;
  task: string;
  hours: number;
  date: string;
}

const ProjectReports: React.FC = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('progress');
  const [dateRange, setDateRange] = useState<[string, string]>(['2024-12-01', '2024-12-31']);
  const [selectedProject, setSelectedProject] = useState<string>('all');

  // 模拟项目进度数据
  const projectProgressData: ProjectProgress[] = [
    {
      id: '1',
      name: '项目管理系统',
      progress: 65,
      status: 'active',
      tasks: 24,
      completedTasks: 16,
      overdueTasks: 2
    },
    {
      id: '2',
      name: '客户管理系统',
      progress: 82,
      status: 'active',
      tasks: 18,
      completedTasks: 15,
      overdueTasks: 0
    },
    {
      id: '3',
      name: '库存管理系统',
      progress: 45,
      status: 'active',
      tasks: 32,
      completedTasks: 14,
      overdueTasks: 5
    },
    {
      id: '4',
      name: '财务管理系统',
      progress: 100,
      status: 'completed',
      tasks: 28,
      completedTasks: 28,
      overdueTasks: 0
    }
  ];

  // 模拟任务完成数据
  const taskCompletionData: TaskCompletion[] = [
    { date: '2024-12-01', completed: 5, inProgress: 8, todo: 12 },
    { date: '2024-12-02', completed: 7, inProgress: 9, todo: 10 },
    { date: '2024-12-03', completed: 9, inProgress: 7, todo: 8 },
    { date: '2024-12-04', completed: 11, inProgress: 6, todo: 6 },
    { date: '2024-12-05', completed: 13, inProgress: 5, todo: 4 },
    { date: '2024-12-06', completed: 15, inProgress: 4, todo: 2 },
    { date: '2024-12-07', completed: 16, inProgress: 3, todo: 1 }
  ];

  // 模拟工时数据
  const timeEntryData: TimeEntry[] = [
    { id: '1', user: '张三', project: '项目管理系统', task: '用户认证功能', hours: 2.5, date: '2024-12-10' },
    { id: '2', user: '李四', project: '项目管理系统', task: '数据库设计', hours: 3.0, date: '2024-12-09' },
    { id: '3', user: '王五', project: '客户管理系统', task: '前端界面设计', hours: 4.5, date: '2024-12-08' },
    { id: '4', user: '赵六', project: '库存管理系统', task: 'API开发', hours: 2.0, date: '2024-12-07' },
    { id: '5', user: '张三', project: '项目管理系统', task: '测试用例编写', hours: 1.5, date: '2024-12-06' }
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      active: 'blue',
      completed: 'green',
      paused: 'orange',
      archived: 'gray'
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      active: '进行中',
      completed: '已完成',
      paused: '已暂停',
      archived: '已归档'
    };
    return texts[status] || status;
  };

  const handleExport = (type: string) => {
    message.success(`导出${type}报表成功`);
  };

  const projectProgressColumns = [
    {
      title: '项目名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <div className="flex items-center">
          <ProjectOutlined className="mr-2 text-gray-400" />
          {name}
        </div>
      )
    },
    {
      title: '进度',
      key: 'progress',
      render: (_: any, record: ProjectProgress) => (
        <div>
          <Progress percent={record.progress} size="small" />
          <div className="text-xs text-gray-500 mt-1">
            {record.completedTasks}/{record.tasks} 任务完成
          </div>
        </div>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>{getStatusText(status)}</Tag>
      )
    },
    {
      title: '逾期任务',
      dataIndex: 'overdueTasks',
      key: 'overdueTasks',
      render: (overdueTasks: number) => (
        <span className={overdueTasks > 0 ? 'text-red-500 font-medium' : ''}>
          {overdueTasks}
        </span>
      )
    }
  ];

  const taskCompletionColumns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date'
    },
    {
      title: '已完成',
      dataIndex: 'completed',
      key: 'completed',
      render: (completed: number) => (
        <Tag icon={<CheckCircleOutlined />} color="success">
          {completed}
        </Tag>
      )
    },
    {
      title: '进行中',
      dataIndex: 'inProgress',
      key: 'inProgress',
      render: (inProgress: number) => (
        <Tag icon={<ExclamationCircleOutlined />} color="processing">
          {inProgress}
        </Tag>
      )
    },
    {
      title: '待办',
      dataIndex: 'todo',
      key: 'todo',
      render: (todo: number) => (
        <Tag icon={<ClockCircleOutlined />} color="warning">
          {todo}
        </Tag>
      )
    }
  ];

  const timeEntryColumns = [
    {
      title: '用户',
      dataIndex: 'user',
      key: 'user',
      render: (user: string) => (
        <div className="flex items-center">
          <UserOutlined className="mr-2 text-gray-400" />
          {user}
        </div>
      )
    },
    {
      title: '项目',
      dataIndex: 'project',
      key: 'project'
    },
    {
      title: '任务',
      dataIndex: 'task',
      key: 'task'
    },
    {
      title: '工时(小时)',
      dataIndex: 'hours',
      key: 'hours',
      align: 'right' as const
    },
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date'
    }
  ];

  return (
    // 添加 h-full 和 flex flex-col 类来确保正确的布局
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>项目报表</Title>
          <Text type="secondary">查看和分析项目数据</Text>
        </div>
        <Space>
          <RangePicker 
            defaultValue={[
              dayjs(dateRange[0]),
              dayjs(dateRange[1])
            ]} 
            onChange={(dates) => {
              if (dates && dates[0] && dates[1]) {
                setDateRange([
                  dates[0].format('YYYY-MM-DD'),
                  dates[1].format('YYYY-MM-DD')
                ]);
              }
            }}
          />
          <Select 
            defaultValue="all" 
            style={{ width: 200 }}
            onChange={setSelectedProject}
          >
            <Option value="all">所有项目</Option>
            <Option value="1">项目管理系统</Option>
            <Option value="2">客户管理系统</Option>
            <Option value="3">库存管理系统</Option>
          </Select>
          <Dropdown
            menu={{
              items: [
                {
                  key: 'excel',
                  label: '导出为Excel',
                  icon: <DownloadOutlined />,
                  onClick: () => handleExport('Excel')
                },
                {
                  key: 'pdf',
                  label: '导出为PDF',
                  icon: <DownloadOutlined />,
                  onClick: () => handleExport('PDF')
                },
                {
                  key: 'csv',
                  label: '导出为CSV',
                  icon: <DownloadOutlined />,
                  onClick: () => handleExport('CSV')
                }
              ]
            }}
          >
            <Button icon={<DownloadOutlined />}>
              导出报表
            </Button>
          </Dropdown>
        </Space>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic
              title="总项目数"
              value={projectProgressData.length}
              prefix={<ProjectOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="平均进度"
              value={Math.round(projectProgressData.reduce((sum, p) => sum + p.progress, 0) / projectProgressData.length)}
              suffix="%"
              prefix={<BarChartOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="总工时"
              value={timeEntryData.reduce((sum, entry) => sum + entry.hours, 0)}
              suffix="小时"
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="逾期任务"
              value={projectProgressData.reduce((sum, p) => sum + p.overdueTasks, 0)}
              prefix={<CloseCircleOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      {/* 报表标签页 */}
      {/* 添加 flex-grow 和 overflow-hidden 类来确保正确的滚动行为 */}
      <div className="flex-grow overflow-hidden">
        <Card className="h-full flex flex-col">
          <div className="flex-grow overflow-auto">
            <Tabs activeKey={activeTab} onChange={setActiveTab}>
              <TabPane 
                tab={
                  <span>
                    <BarChartOutlined />
                    项目进度
                  </span>
                } 
                key="progress"
              >
                <Table 
                  dataSource={projectProgressData} 
                  columns={projectProgressColumns} 
                  rowKey="id"
                  pagination={false}
                  scroll={{ y: 400 }}
                />
              </TabPane>
              
              <TabPane 
                tab={
                  <span>
                    <LineChartOutlined />
                    任务完成趋势
                  </span>
                } 
                key="tasks"
              >
                <div className="text-center py-10">
                  <LineChartOutlined className="text-6xl text-gray-300 mb-4" />
                  <Title level={4} type="secondary">任务完成趋势图表</Title>
                  <Text type="secondary">此功能将在后续版本中提供</Text>
                </div>
                <Table 
                  dataSource={taskCompletionData} 
                  columns={taskCompletionColumns} 
                  rowKey="date"
                  pagination={false}
                  className="mt-6"
                  scroll={{ y: 300 }}
                />
              </TabPane>
              
              <TabPane 
                tab={
                  <span>
                    <ClockCircleOutlined />
                    工时分析
                  </span>
                } 
                key="time"
              >
                <Table 
                  dataSource={timeEntryData} 
                  columns={timeEntryColumns} 
                  rowKey="id"
                  pagination={{
                    pageSize: 5
                  }}
                  scroll={{ y: 400 }}
                />
              </TabPane>
              
              <TabPane 
                tab={
                  <span>
                    <PieChartOutlined />
                    资源分配
                  </span>
                } 
                key="resources"
              >
                <div className="text-center py-10">
                  <PieChartOutlined className="text-6xl text-gray-300 mb-4" />
                  <Title level={4} type="secondary">资源分配图表</Title>
                  <Text type="secondary">此功能将在后续版本中提供</Text>
                </div>
              </TabPane>
            </Tabs>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProjectReports;