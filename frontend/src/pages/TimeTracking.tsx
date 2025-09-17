import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Typography, 
  Button, 
  Space, 
  Table, 
  Modal, 
  Form, 
  Input, 
  InputNumber, 
  DatePicker, 
  Select, 
  Row, 
  Col,
  Statistic,
  Tabs,
  Tag,
  message
} from 'antd';
import { 
  PlayCircleOutlined, 
  StopOutlined, 
  PlusOutlined, 
  FilterOutlined,
  ClockCircleOutlined,
  UserOutlined,
  ProjectOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;
const { TabPane } = Tabs;

interface TimeEntry {
  id: string;
  description: string;
  hours: number;
  date: string;
  user: {
    id: string;
    username: string;
    fullName: string;
  };
  task?: {
    id: string;
    title: string;
    project: {
      id: string;
      name: string;
    };
  };
  project?: {
    id: string;
    name: string;
  };
}

const TimeTracking: React.FC = () => {
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerStartTime, setTimerStartTime] = useState<number | null>(null);
  const [activeTimer, setActiveTimer] = useState<any>(null);
  const [form] = Form.useForm();
  const [filterForm] = Form.useForm();
  const [stats, setStats] = useState({
    totalHours: 0,
    todayHours: 0,
    thisWeekHours: 0
  });

  // 模拟数据
  const mockTimeEntries: TimeEntry[] = [
    {
      id: '1',
      description: '开发用户认证功能',
      hours: 2.5,
      date: '2024-12-10',
      user: {
        id: '1',
        username: 'zhangsan',
        fullName: '张三'
      },
      task: {
        id: '1',
        title: '用户认证功能实现',
        project: {
          id: '1',
          name: '项目管理系统'
        }
      }
    },
    {
      id: '2',
      description: '设计数据库结构',
      hours: 3.0,
      date: '2024-12-09',
      user: {
        id: '1',
        username: 'zhangsan',
        fullName: '张三'
      },
      task: {
        id: '2',
        title: '数据库设计',
        project: {
          id: '1',
          name: '项目管理系统'
        }
      }
    },
    {
      id: '3',
      description: '项目规划会议',
      hours: 1.5,
      date: '2024-12-08',
      user: {
        id: '1',
        username: 'zhangsan',
        fullName: '张三'
      },
      project: {
        id: '1',
        name: '项目管理系统'
      }
    }
  ];

  const mockStats = {
    totalHours: 42.5,
    todayHours: 2.5,
    thisWeekHours: 18.0
  };

  useEffect(() => {
    setTimeEntries(mockTimeEntries);
    setStats(mockStats);
  }, []);

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD')
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description'
    },
    {
      title: '项目/任务',
      key: 'projectTask',
      render: (_: any, record: TimeEntry) => (
        <div>
          {record.task ? (
            <div>
              <Tag icon={<ProjectOutlined />} color="blue">
                {record.task.project.name}
              </Tag>
              <div className="text-sm text-gray-600">{record.task.title}</div>
            </div>
          ) : record.project ? (
            <Tag icon={<ProjectOutlined />} color="blue">
              {record.project.name}
            </Tag>
          ) : (
            '无关联'
          )}
        </div>
      )
    },
    {
      title: '工时(小时)',
      dataIndex: 'hours',
      key: 'hours',
      align: 'right' as const
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: TimeEntry) => (
        <Space size="middle">
          <Button type="link" size="small">编辑</Button>
          <Button type="link" size="small" danger>删除</Button>
        </Space>
      )
    }
  ];

  const handleAddTimeEntry = () => {
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleFinish = (values: any) => {
    console.log('Received values:', values);
    message.success('工时记录已保存');
    setIsModalVisible(false);
  };

  const handleStartTimer = () => {
    setIsTimerRunning(true);
    setTimerStartTime(Date.now());
    setActiveTimer({
      description: '计时中...',
      startTime: Date.now()
    });
    message.success('计时器已启动');
  };

  const handleStopTimer = () => {
    if (timerStartTime) {
      const elapsedHours = (Date.now() - timerStartTime) / (1000 * 60 * 60);
      console.log('Elapsed hours:', elapsedHours);
      // 这里应该调用API保存计时记录
    }
    setIsTimerRunning(false);
    setTimerStartTime(null);
    setActiveTimer(null);
    message.success('计时器已停止');
  };

  const handleFilter = (values: any) => {
    console.log('Filter values:', values);
    // 这里应该调用API获取过滤后的数据
  };

  return (
    // 添加 h-full 和 flex flex-col 类来确保正确的布局
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>工时跟踪</Title>
          <Text type="secondary">记录和管理工作时间</Text>
        </div>
        <Space>
          <Button 
            type={isTimerRunning ? "primary" : "default"}
            icon={isTimerRunning ? <StopOutlined /> : <PlayCircleOutlined />}
            onClick={isTimerRunning ? handleStopTimer : handleStartTimer}
            danger={isTimerRunning}
          >
            {isTimerRunning ? '停止计时' : '开始计时'}
          </Button>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAddTimeEntry}
          >
            添加工时
          </Button>
        </Space>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} className="mb-6">
        <Col span={8}>
          <Card>
            <Statistic
              title="总工时"
              value={stats.totalHours}
              precision={1}
              valueStyle={{ color: '#3f8600' }}
              prefix={<ClockCircleOutlined />}
              suffix="小时"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="今日工时"
              value={stats.todayHours}
              precision={1}
              valueStyle={{ color: '#1890ff' }}
              prefix={<ClockCircleOutlined />}
              suffix="小时"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="本周工时"
              value={stats.thisWeekHours}
              precision={1}
              valueStyle={{ color: '#722ed1' }}
              prefix={<ClockCircleOutlined />}
              suffix="小时"
            />
          </Card>
        </Col>
      </Row>

      {/* 过滤器 */}
      <Card className="mb-6">
        <Form
          form={filterForm}
          layout="inline"
          onFinish={handleFilter}
        >
          <Form.Item name="dateRange" label="日期范围">
            <RangePicker />
          </Form.Item>
          <Form.Item name="project" label="项目">
            <Select placeholder="选择项目" style={{ width: 200 }}>
              <Option value="1">项目管理系统</Option>
              <Option value="2">客户管理系统</Option>
              <Option value="3">库存管理系统</Option>
            </Select>
          </Form.Item>
          <Form.Item name="task" label="任务">
            <Select placeholder="选择任务" style={{ width: 200 }}>
              <Option value="1">用户认证功能实现</Option>
              <Option value="2">数据库设计</Option>
              <Option value="3">前端界面设计</Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" icon={<FilterOutlined />}>
              筛选
            </Button>
          </Form.Item>
        </Form>
      </Card>

      {/* 工时记录表格 */}
      {/* 添加 flex-grow 和 overflow-hidden 类来确保正确的滚动行为 */}
      <div className="flex-grow overflow-hidden">
        <Card className="h-full flex flex-col">
          <div className="flex-grow overflow-auto">
            <Tabs defaultActiveKey="1" className="h-full flex flex-col">
              <TabPane tab={<span><ClockCircleOutlined />工时记录</span>} key="1" className="h-full">
                <div className="h-full overflow-auto">
                  <Table 
                    dataSource={timeEntries} 
                    columns={columns} 
                    rowKey="id"
                    pagination={{
                      pageSize: 10
                    }}
                    scroll={{ x: 800 }}
                  />
                </div>
              </TabPane>
              <TabPane tab={<span><BarChartOutlined />统计报表</span>} key="2">
                <div className="text-center py-10">
                  <BarChartOutlined className="text-6xl text-gray-300 mb-4" />
                  <Title level={4} type="secondary">统计报表功能开发中</Title>
                  <Text type="secondary">将提供详细的工时统计和分析功能</Text>
                </div>
              </TabPane>
            </Tabs>
          </div>
        </Card>
      </div>

      {/* 添加工时模态框 */}
      <Modal
        title="添加工时记录"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText="保存"
        cancelText="取消"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
        >
          <Form.Item
            label="项目"
            name="project"
          >
            <Select placeholder="选择项目">
              <Option value="1">项目管理系统</Option>
              <Option value="2">客户管理系统</Option>
              <Option value="3">库存管理系统</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            label="任务"
            name="task"
          >
            <Select placeholder="选择任务">
              <Option value="1">用户认证功能实现</Option>
              <Option value="2">数据库设计</Option>
              <Option value="3">前端界面设计</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            label="描述"
            name="description"
            rules={[{ required: true, message: '请输入工时描述' }]}
          >
            <Input.TextArea placeholder="请输入工时描述" rows={3} />
          </Form.Item>
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label="工时(小时)"
              name="hours"
              rules={[{ required: true, message: '请输入工时' }]}
            >
              <InputNumber 
                min={0} 
                step={0.5} 
                placeholder="工时" 
                className="w-full"
              />
            </Form.Item>
            
            <Form.Item
              label="日期"
              name="date"
              rules={[{ required: true, message: '请选择日期' }]}
            >
              <DatePicker className="w-full" />
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default TimeTracking;