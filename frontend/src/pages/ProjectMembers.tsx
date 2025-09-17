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
  Select, 
  Avatar, 
  Tag, 
  message,
  List,
  Row,
  Col,
  Statistic,
  Divider
} from 'antd';
import { 
  UserAddOutlined, 
  UserOutlined, 
  MailOutlined, 
  PhoneOutlined,
  TeamOutlined,
  CalendarOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
  EyeOutlined
} from '@ant-design/icons';
import { useParams } from 'react-router-dom';

const { Title, Text } = Typography;
const { Option } = Select;

interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  joinedAt: string;
  lastActive: string;
  avatar?: string;
  workload?: number; // 工作负载百分比
}

const ProjectMembers: React.FC = () => {
  const { id } = useParams();
  const [members, setMembers] = useState<Member[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  // 模拟数据
  const mockMembers: Member[] = [
    {
      id: '1',
      name: '张三',
      email: 'zhangsan@example.com',
      role: 'OWNER',
      joinedAt: '2024-01-15',
      lastActive: '2024-12-10',
      workload: 85
    },
    {
      id: '2',
      name: '李四',
      email: 'lisi@example.com',
      role: 'ADMIN',
      joinedAt: '2024-02-20',
      lastActive: '2024-12-10',
      workload: 70
    },
    {
      id: '3',
      name: '王五',
      email: 'wangwu@example.com',
      role: 'MEMBER',
      joinedAt: '2024-03-10',
      lastActive: '2024-12-09',
      workload: 45
    },
    {
      id: '4',
      name: '赵六',
      email: 'zhaoliu@example.com',
      role: 'MEMBER',
      joinedAt: '2024-04-05',
      lastActive: '2024-12-08',
      workload: 30
    },
    {
      id: '5',
      name: '钱七',
      email: 'qianqi@example.com',
      role: 'VIEWER',
      joinedAt: '2024-05-12',
      lastActive: '2024-12-07',
      workload: 15
    }
  ];

  useEffect(() => {
    setMembers(mockMembers);
  }, []);

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      OWNER: 'red',
      ADMIN: 'orange',
      MEMBER: 'blue',
      VIEWER: 'green'
    };
    return colors[role] || 'default';
  };

  const getRoleText = (role: string) => {
    const texts: Record<string, string> = {
      OWNER: '所有者',
      ADMIN: '管理员',
      MEMBER: '成员',
      VIEWER: '观察者'
    };
    return texts[role] || role;
  };

  const getWorkloadStatus = (workload: number) => {
    if (workload > 80) return { color: 'red', text: '过载' };
    if (workload > 60) return { color: 'orange', text: '较重' };
    if (workload > 30) return { color: 'blue', text: '正常' };
    return { color: 'green', text: '较轻' };
  };

  const handleAddMember = () => {
    setEditingMember(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditMember = (member: Member) => {
    setEditingMember(member);
    form.setFieldsValue({
      name: member.name,
      email: member.email,
      role: member.role
    });
    setIsModalVisible(true);
  };

  const handleDeleteMember = (memberId: string) => {
    // 这里应该调用API删除成员
    setMembers(members.filter(m => m.id !== memberId));
    message.success('成员已移除');
  };

  const handleFinish = (values: any) => {
    if (editingMember) {
      // 编辑成员
      setMembers(members.map(m => 
        m.id === editingMember.id 
          ? { ...m, ...values } 
          : m
      ));
      message.success('成员信息已更新');
    } else {
      // 添加新成员
      const newMember: Member = {
        id: `${members.length + 1}`,
        name: values.name,
        email: values.email,
        role: values.role,
        joinedAt: new Date().toISOString().split('T')[0],
        lastActive: new Date().toISOString().split('T')[0],
        workload: 0
      };
      setMembers([...members, newMember]);
      message.success('成员已邀请');
    }
    setIsModalVisible(false);
  };

  const columns = [
    {
      title: '成员',
      key: 'member',
      render: (_: any, record: Member) => (
        <div className="flex items-center">
          <Avatar 
            icon={<UserOutlined />} 
            className="mr-3"
            src={record.avatar}
          />
          <div>
            <div className="font-medium">{record.name}</div>
            <div className="text-sm text-gray-500">{record.email}</div>
          </div>
        </div>
      )
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => (
        <Tag color={getRoleColor(role)}>{getRoleText(role)}</Tag>
      )
    },
    {
      title: '工作负载',
      key: 'workload',
      render: (_: any, record: Member) => record.workload !== undefined ? (
        <div>
          <div className="flex items-center">
            <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${record.workload}%` }}
              ></div>
            </div>
            <span>{record.workload}%</span>
          </div>
          <div className="text-xs text-gray-500">
            {getWorkloadStatus(record.workload!).text}
          </div>
        </div>
      ) : (
        <Text type="secondary">暂无数据</Text>
      )
    },
    {
      title: '加入时间',
      dataIndex: 'joinedAt',
      key: 'joinedAt',
      render: (date: string) => (
        <div className="flex items-center">
          <CalendarOutlined className="mr-1 text-gray-400" />
          {date}
        </div>
      )
    },
    {
      title: '最后活跃',
      dataIndex: 'lastActive',
      key: 'lastActive'
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Member) => (
        <Space size="middle">
          <Button 
            type="link" 
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditMember(record)}
          >
            编辑
          </Button>
          {record.role !== 'OWNER' && (
            <Button 
              type="link" 
              size="small" 
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteMember(record.id)}
            >
              移除
            </Button>
          )}
        </Space>
      )
    }
  ];

  const filteredMembers = members.filter(member => 
    member.name.toLowerCase().includes(searchText.toLowerCase()) ||
    member.email.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    // 添加 h-full 和 flex flex-col 类来确保正确的布局
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>项目成员</Title>
          <Text type="secondary">管理项目团队成员和权限</Text>
        </div>
        <Button 
          type="primary" 
          icon={<UserAddOutlined />}
          onClick={handleAddMember}
        >
          邀请成员
        </Button>
      </div>

      {/* 统计信息 */}
      <Row gutter={16} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic
              title="总成员数"
              value={members.length}
              prefix={<TeamOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="管理员"
              value={members.filter(m => m.role === 'ADMIN').length}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="工作负载过高"
              value={members.filter(m => m.workload && m.workload > 80).length}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="观察者"
              value={members.filter(m => m.role === 'VIEWER').length}
              prefix={<EyeOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* 搜索框 */}
      <Card className="mb-6">
        <Input
          placeholder="搜索成员姓名或邮箱"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
        />
      </Card>

      {/* 成员列表 */}
      {/* 添加 flex-grow 和 overflow-hidden 类来确保正确的滚动行为 */}
      <div className="flex-grow overflow-hidden">
        <Card className="h-full flex flex-col">
          <div className="flex-grow overflow-auto">
            <Table 
              dataSource={filteredMembers} 
              columns={columns} 
              rowKey="id"
              pagination={{
                pageSize: 10
              }}
              scroll={{ x: 800 }}
            />
          </div>
        </Card>
      </div>

      {/* 邀请/编辑成员模态框 */}
      <Modal
        title={editingMember ? "编辑成员" : "邀请成员"}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText={editingMember ? "更新" : "邀请"}
        cancelText="取消"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
        >
          <Form.Item
            label="姓名"
            name="name"
            rules={[{ required: true, message: '请输入成员姓名' }]}
          >
            <Input placeholder="请输入成员姓名" />
          </Form.Item>
          
          <Form.Item
            label="邮箱"
            name="email"
            rules={[
              { required: true, message: '请输入邮箱地址' },
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}
          >
            <Input placeholder="请输入邮箱地址" prefix={<MailOutlined />} />
          </Form.Item>
          
          <Form.Item
            label="角色"
            name="role"
            initialValue="MEMBER"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select>
              <Option value="OWNER">所有者</Option>
              <Option value="ADMIN">管理员</Option>
              <Option value="MEMBER">成员</Option>
              <Option value="VIEWER">观察者</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProjectMembers;