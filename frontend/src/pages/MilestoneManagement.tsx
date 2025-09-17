import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Typography, 
  Button, 
  Space, 
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  message,
  Tag,
  Table,
  Tabs,
  Descriptions,
  Badge,
  Row,
  Col,
  Statistic,
  Progress
} from 'antd';
import { 
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import { useParams } from 'react-router-dom';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;
const { TabPane } = Tabs;

interface Milestone {
  id: string;
  name: string;
  description: string;
  dueDate: string;
  status: 'ACTIVE' | 'COMPLETED' | 'OVERDUE';
  createdAt: string;
  updatedAt: string;
}

const MilestoneManagement: React.FC = () => {
  const { id } = useParams();
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<Milestone | null>(null);
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('list');
  const [milestoneStats, setMilestoneStats] = useState({
    total: 0,
    completed: 0,
    overdue: 0,
    inProgress: 0
  });

  // 模拟里程碑数据
  const mockMilestones: Milestone[] = [
    {
      id: '1',
      name: '项目启动',
      description: '完成项目启动会议和初步规划',
      dueDate: '2024-12-15',
      status: 'COMPLETED',
      createdAt: '2024-12-01',
      updatedAt: '2024-12-15'
    },
    {
      id: '2',
      name: '需求分析完成',
      description: '完成所有用户需求分析和文档编写',
      dueDate: '2024-12-30',
      status: 'COMPLETED',
      createdAt: '2024-12-01',
      updatedAt: '2024-12-28'
    },
    {
      id: '3',
      name: '系统设计完成',
      description: '完成系统架构设计和技术选型',
      dueDate: '2025-01-15',
      status: 'ACTIVE',
      createdAt: '2024-12-01',
      updatedAt: '2025-01-05'
    },
    {
      id: '4',
      name: '核心功能开发',
      description: '完成核心功能模块的开发工作',
      dueDate: '2025-02-15',
      status: 'ACTIVE',
      createdAt: '2024-12-01',
      updatedAt: '2025-01-05'
    },
    {
      id: '5',
      name: '测试完成',
      description: '完成所有测试工作并修复发现的问题',
      dueDate: '2025-03-01',
      status: 'ACTIVE',
      createdAt: '2024-12-01',
      updatedAt: '2025-01-05'
    }
  ];

  // 模拟统计数据
  const mockStats = {
    total: 5,
    completed: 2,
    overdue: 0,
    inProgress: 3
  };

  useEffect(() => {
    setMilestones(mockMilestones);
    setMilestoneStats(mockStats);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'success';
      case 'OVERDUE':
        return 'error';
      case 'ACTIVE':
        return 'processing';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return '已完成';
      case 'OVERDUE':
        return '已逾期';
      case 'ACTIVE':
        return '进行中';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircleOutlined />;
      case 'OVERDUE':
        return <ExclamationCircleOutlined />;
      case 'ACTIVE':
        return <ClockCircleOutlined />;
      default:
        return null;
    }
  };

  const handleAddMilestone = () => {
    setEditingMilestone(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditMilestone = (milestone: Milestone) => {
    setEditingMilestone(milestone);
    form.setFieldsValue({
      name: milestone.name,
      description: milestone.description,
      dueDate: milestone.dueDate,
      status: milestone.status
    });
    setIsModalVisible(true);
  };

  const handleDeleteMilestone = (milestoneId: string) => {
    setMilestones(milestones.filter(m => m.id !== milestoneId));
    message.success('里程碑已删除');
  };

  const handleFinish = (values: any) => {
    if (editingMilestone) {
      // 编辑里程碑
      setMilestones(milestones.map(m => 
        m.id === editingMilestone.id 
          ? { 
              ...m, 
              name: values.name,
              description: values.description,
              dueDate: values.dueDate.format('YYYY-MM-DD'),
              status: values.status,
              updatedAt: new Date().toISOString()
            } 
          : m
      ));
      message.success('里程碑已更新');
    } else {
      // 添加新里程碑
      const newMilestone: Milestone = {
        id: `${milestones.length + 1}`,
        name: values.name,
        description: values.description,
        dueDate: values.dueDate.format('YYYY-MM-DD'),
        status: values.status,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setMilestones([...milestones, newMilestone]);
      message.success('里程碑已添加');
    }
    setIsModalVisible(false);
  };

  // 里程碑表格列定义
  const columns = [
    {
      title: '里程碑名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '截止日期',
      dataIndex: 'dueDate',
      key: 'dueDate',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <div className="flex items-center">
          {getStatusIcon(status)}
          <Badge 
            status={getStatusColor(status)} 
            text={getStatusText(status)} 
            className="ml-2"
          />
        </div>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Milestone) => (
        <Space size="middle">
          <Button 
            icon={<EditOutlined />} 
            onClick={() => handleEditMilestone(record)}
            size="small"
          >
            编辑
          </Button>
          <Button 
            icon={<DeleteOutlined />} 
            onClick={() => handleDeleteMilestone(record.id)}
            size="small"
            danger
          >
            删除
          </Button>
        </Space>
      ),
    },
  ];

  return (
    // 添加 h-full 和 flex flex-col 类来确保正确的布局
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>里程碑管理</Title>
          <Text type="secondary">跟踪项目关键节点和重要事件</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddMilestone}>
          添加里程碑
        </Button>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="总里程碑"
              value={milestoneStats.total}
              prefix={<CalendarOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="已完成"
              value={milestoneStats.completed}
              valueStyle={{ color: '#52c41a' }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="进行中"
              value={milestoneStats.inProgress}
              valueStyle={{ color: '#1890ff' }}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="已逾期"
              value={milestoneStats.overdue}
              valueStyle={{ color: '#ff4d4f' }}
              prefix={<ExclamationCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* 进度条 */
}
      <Card className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <Text strong>里程碑完成进度</Text>
          <Text>{Math.round((milestoneStats.completed / milestoneStats.total) * 100)}%</Text>
        </div>
        <Progress 
          percent={Math.round((milestoneStats.completed / milestoneStats.total) * 100)} 
          status="active" 
        />
      </Card>

      {/* 标签页内容 */}
      {/* 添加 flex-grow 和 overflow-hidden 类来确保正确的滚动行为 */}
      <div className="flex-grow overflow-hidden">
        <Tabs activeKey={activeTab} onChange={setActiveTab} className="h-full flex flex-col">
          <TabPane tab="里程碑列表" key="list" className="h-full">
            <Card className="h-full flex flex-col">
              <div className="flex-grow overflow-auto">
                <Table 
                  dataSource={milestones} 
                  columns={columns} 
                  pagination={false}
                  scroll={{ y: 500 }}
                />
              </div>
            </Card>
          </TabPane>
          
          <TabPane tab="里程碑详情" key="detail" className="h-full">
            <Card className="h-full overflow-auto">
              {milestones.map(milestone => (
                <Card 
                  key={milestone.id} 
                  className="mb-4"
                  title={
                    <div className="flex justify-between items-center">
                      <span>{milestone.name}</span>
                      <div className="flex items-center">
                        {getStatusIcon(milestone.status)}
                        <Badge 
                          status={getStatusColor(milestone.status)} 
                          text={getStatusText(milestone.status)} 
                          className="ml-2"
                        />
                      </div>
                    </div>
                  }
                >
                  <Descriptions column={1}>
                    <Descriptions.Item label="描述">{milestone.description}</Descriptions.Item>
                    <Descriptions.Item label="截止日期">{milestone.dueDate}</Descriptions.Item>
                    <Descriptions.Item label="创建时间">{milestone.createdAt}</Descriptions.Item>
                    <Descriptions.Item label="更新时间">{milestone.updatedAt}</Descriptions.Item>
                  </Descriptions>
                  <div className="mt-4">
                    <Space>
                      <Button 
                        icon={<EditOutlined />} 
                        onClick={() => handleEditMilestone(milestone)}
                      >
                        编辑
                      </Button>
                      <Button 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleDeleteMilestone(milestone.id)}
                        danger
                      >
                        删除
                      </Button>
                    </Space>
                  </div>
                </Card>
              ))}
            </Card>
          </TabPane>
        </Tabs>
      </div>

      {/* 里程碑编辑模态框 */}
      <Modal
        title={editingMilestone ? "编辑里程碑" : "添加里程碑"}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText={editingMilestone ? "更新" : "创建"}
        cancelText="取消"
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
        >
          <Form.Item
            label="里程碑名称"
            name="name"
            rules={[{ required: true, message: '请输入里程碑名称' }]}
          >
            <Input placeholder="请输入里程碑名称" />
          </Form.Item>
          
          <Form.Item
            label="描述"
            name="description"
          >
            <Input.TextArea placeholder="请输入里程碑描述" rows={3} />
          </Form.Item>
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label="截止日期"
              name="dueDate"
              rules={[{ required: true, message: '请选择截止日期' }]}
            >
              <DatePicker className="w-full" />
            </Form.Item>
            
            <Form.Item
              label="状态"
              name="status"
              initialValue="ACTIVE"
            >
              <Select>
                <Option value="ACTIVE">进行中</Option>
                <Option value="COMPLETED">已完成</Option>
                <Option value="OVERDUE">已逾期</Option>
              </Select>
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default MilestoneManagement;