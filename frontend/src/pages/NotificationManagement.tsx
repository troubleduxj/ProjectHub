import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Typography, 
  Button, 
  Space, 
  Badge,
  List,
  Avatar,
  Tag,
  Switch,
  Dropdown,
  Menu,
  message,
  Empty,
  Spin
} from 'antd';
import { 
  BellOutlined,
  CheckCircleOutlined,
  WarningOutlined,
  CloseCircleOutlined,
  InfoCircleOutlined,
  MailOutlined,
  SettingOutlined,
  CheckOutlined,
  DeleteOutlined,
  EyeOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

interface Notification {
  id: string;
  title: string;
  content: string;
  type: 'INFO' | 'WARNING' | 'ERROR' | 'TASK_ASSIGNED' | 'TASK_COMPLETED' | 'PROJECT_UPDATED' | 'DEADLINE_APPROACHING';
  isRead: boolean;
  createdAt: string;
}

const NotificationManagement: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);

  // 模拟通知数据
  const mockNotifications: Notification[] = [
    {
      id: '1',
      title: '任务已分配',
      content: '您被分配了一个新任务: "用户认证功能" (项目: 项目管理系统)',
      type: 'TASK_ASSIGNED',
      isRead: false,
      createdAt: '2024-12-01T10:00:00Z'
    },
    {
      id: '2',
      title: '项目更新',
      content: '项目 "项目管理系统" 有更新',
      type: 'PROJECT_UPDATED',
      isRead: false,
      createdAt: '2024-12-01T09:30:00Z'
    },
    {
      id: '3',
      title: '任务已完成',
      content: '您创建的任务已完成: "数据库设计" (项目: 项目管理系统)',
      type: 'TASK_COMPLETED',
      isRead: true,
      createdAt: '2024-11-30T16:45:00Z'
    },
    {
      id: '4',
      title: '任务截止日期提醒',
      content: '任务 "API接口开发" (项目: 项目管理系统) 将于明天截止',
      type: 'DEADLINE_APPROACHING',
      isRead: false,
      createdAt: '2024-11-30T14:20:00Z'
    },
    {
      id: '5',
      title: '系统通知',
      content: '系统维护将在今晚12点进行，预计持续30分钟',
      type: 'INFO',
      isRead: true,
      createdAt: '2024-11-29T18:00:00Z'
    }
  ];

  useEffect(() => {
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.isRead).length);
  }, []);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'INFO':
        return <InfoCircleOutlined />;
      case 'WARNING':
        return <WarningOutlined />;
      case 'ERROR':
        return <CloseCircleOutlined />;
      case 'TASK_ASSIGNED':
        return <BellOutlined />;
      case 'TASK_COMPLETED':
        return <CheckCircleOutlined />;
      case 'PROJECT_UPDATED':
        return <BellOutlined />;
      case 'DEADLINE_APPROACHING':
        return <WarningOutlined />;
      default:
        return <BellOutlined />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'INFO':
        return 'blue';
      case 'WARNING':
        return 'orange';
      case 'ERROR':
        return 'red';
      case 'TASK_ASSIGNED':
        return 'purple';
      case 'TASK_COMPLETED':
        return 'green';
      case 'PROJECT_UPDATED':
        return 'blue';
      case 'DEADLINE_APPROACHING':
        return 'orange';
      default:
        return 'default';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'INFO':
        return '信息';
      case 'WARNING':
        return '警告';
      case 'ERROR':
        return '错误';
      case 'TASK_ASSIGNED':
        return '任务分配';
      case 'TASK_COMPLETED':
        return '任务完成';
      case 'PROJECT_UPDATED':
        return '项目更新';
      case 'DEADLINE_APPROACHING':
        return '截止提醒';
      default:
        return type;
    }
  };

  const handleMarkAsRead = (notificationId: string) => {
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, isRead: true } : n
    ));
    setUnreadCount(unreadCount - 1);
    message.success('通知已标记为已读');
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    setUnreadCount(0);
    message.success('所有通知已标记为已读');
  };

  const handleDelete = (notificationId: string) => {
    setNotifications(notifications.filter(n => n.id !== notificationId));
    const notification = notifications.find(n => n.id === notificationId);
    if (notification && !notification.isRead) {
      setUnreadCount(unreadCount - 1);
    }
    message.success('通知已删除');
  };

  const handleEmailNotificationsChange = (checked: boolean) => {
    setEmailNotifications(checked);
    message.success(`邮件通知已${checked ? '开启' : '关闭'}`);
  };

  const menu = (
    <Menu>
      <Menu.Item key="markAll" icon={<CheckOutlined />} onClick={handleMarkAllAsRead}>
        全部标记为已读
      </Menu.Item>
      <Menu.Item key="settings" icon={<SettingOutlined />}>
        通知设置
      </Menu.Item>
    </Menu>
  );

  return (
    // 添加 h-full 和 flex flex-col 类来确保正确的布局
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>通知中心</Title>
          <Text type="secondary">管理您的系统通知和提醒</Text>
        </div>
        <Space>
          <Badge count={unreadCount} overflowCount={99}>
            <Button type="primary" icon={<BellOutlined />}>
              通知
            </Button>
          </Badge>
          <Dropdown overlay={menu} trigger={['click']}>
            <Button icon={<SettingOutlined />}>
              操作
            </Button>
          </Dropdown>
        </Space>
      </div>

      {/* 通知设置卡片 */}
      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <Text strong>邮件通知</Text>
            <br />
            <Text type="secondary">通过邮件接收重要通知</Text>
          </div>
          <Switch 
            checked={emailNotifications} 
            onChange={handleEmailNotificationsChange}
            checkedChildren={<MailOutlined />}
            unCheckedChildren={<MailOutlined />}
          />
        </div>
      </Card>

      {/* 通知列表 */}
      {/* 添加 flex-grow 和 overflow-hidden 类来确保正确的滚动行为 */}
      <div className="flex-grow overflow-hidden">
        <Card className="h-full flex flex-col">
          {/* 添加 overflow-auto 类来确保内容可以滚动 */}
          <div className="flex-grow overflow-auto">
            {loading ? (
              <div className="text-center py-12">
                <Spin size="large" />
              </div>
            ) : notifications.length === 0 ? (
              <Empty 
                description="暂无通知" 
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            ) : (
              <List
                itemLayout="horizontal"
                dataSource={notifications}
                renderItem={notification => (
                  <List.Item
                    actions={[
                      !notification.isRead && (
                        <Button 
                          type="link" 
                          size="small" 
                          icon={<EyeOutlined />} 
                          onClick={() => handleMarkAsRead(notification.id)}
                        >
                          标记为已读
                        </Button>
                      ),
                      <Button 
                        type="link" 
                        size="small" 
                        icon={<DeleteOutlined />} 
                        onClick={() => handleDelete(notification.id)}
                        danger
                      >
                        删除
                      </Button>
                    ].filter(Boolean)}
                  >
                    <List.Item.Meta
                      avatar={
                        <Avatar 
                          icon={getTypeIcon(notification.type)} 
                          style={{ 
                            backgroundColor: notification.isRead ? '#f0f0f0' : getTypeColor(notification.type),
                            color: notification.isRead ? '#999' : '#fff'
                          }}
                        />
                      }
                      title={
                        <div className="flex items-center">
                          <span className={notification.isRead ? 'text-gray-500' : ''}>
                            {notification.title}
                          </span>
                          {!notification.isRead && (
                            <Badge status="processing" className="ml-2" />
                          )}
                          <Tag 
                            color={notification.isRead ? 'default' : getTypeColor(notification.type)} 
                            className="ml-2"
                          >
                            {getTypeText(notification.type)}
                          </Tag>
                        </div>
                      }
                      description={
                        <div>
                          <div className={notification.isRead ? 'text-gray-500' : ''}>
                            {notification.content}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            {new Date(notification.createdAt).toLocaleString()}
                          </div>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default NotificationManagement;