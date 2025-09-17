import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Badge, Dropdown, Avatar, Space, Typography, Drawer } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  ProjectOutlined,
  CalendarOutlined,
  BarChartOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  FileOutlined,
  FlagOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Link, Outlet, useNavigate } from 'react-router-dom';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  // 检查是否为移动端
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setCollapsed(true);
      }
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    return () => {
      window.removeEventListener('resize', checkIsMobile);
    };
  }, []);

  const toggleCollapsed = () => {
    if (isMobile) {
      setMobileMenuVisible(!mobileMenuVisible);
    } else {
      setCollapsed(!collapsed);
    }
  };

  const handleLogout = () => {
    // 这里应该实现实际的登出逻辑
    navigate('/login');
  };

  const notificationMenu = (
    <div className="w-80 p-2">
      <div className="flex justify-between items-center mb-2">
        <Text strong>通知</Text>
        <Button type="link" size="small">标记所有为已读</Button>
      </div>
      <div className="max-h-96 overflow-y-auto">
        <div className="p-2 hover:bg-gray-100 rounded cursor-pointer">
          <div className="flex items-start">
            <Avatar size="small" icon={<UserOutlined />} className="mr-2 mt-1" />
            <div>
              <Text strong>任务已分配</Text>
              <br />
              <Text type="secondary" className="text-xs">您被分配了一个新任务: "用户认证功能"</Text>
              <br />
              <Text type="secondary" className="text-xs">2小时前</Text>
            </div>
          </div>
        </div>
        <div className="p-2 hover:bg-gray-100 rounded cursor-pointer">
          <div className="flex items-start">
            <Avatar size="small" icon={<ProjectOutlined />} className="mr-2 mt-1" />
            <div>
              <Text strong>项目更新</Text>
              <br />
              <Text type="secondary" className="text-xs">项目 "项目管理系统" 有更新</Text>
              <br />
              <Text type="secondary" className="text-xs">3小时前</Text>
            </div>
          </div>
        </div>
        <div className="p-2 hover:bg-gray-100 rounded cursor-pointer">
          <div className="flex items-start">
            <Avatar size="small" icon={<ClockCircleOutlined />} className="mr-2 mt-1" />
            <div>
              <Text strong>截止日期提醒</Text>
              <br />
              <Text type="secondary" className="text-xs">任务 "API接口开发" 将于明天截止</Text>
              <br />
              <Text type="secondary" className="text-xs">5小时前</Text>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t pt-2 mt-2 text-center">
        <Button type="link" onClick={() => navigate('/notifications')}>查看所有通知</Button>
      </div>
    </div>
  );

  const userMenu = (
    <div className="w-64 p-2">
      <div className="p-2">
        <div className="flex items-center">
          <Avatar size="large" icon={<UserOutlined />} className="mr-3" />
          <div>
            <Text strong>张三</Text>
            <br />
            <Text type="secondary">项目经理</Text>
          </div>
        </div>
      </div>
      <div className="border-t border-b py-2">
        <div className="px-2 py-1 hover:bg-gray-100 rounded cursor-pointer">
          <Space>
            <UserOutlined />
            <span>个人资料</span>
          </Space>
        </div>
        <div className="px-2 py-1 hover:bg-gray-100 rounded cursor-pointer">
          <Space>
            <SettingOutlined />
            <span>账户设置</span>
          </Space>
        </div>
      </div>
      <div className="px-2 py-1 hover:bg-gray-100 rounded cursor-pointer" onClick={handleLogout}>
        <Space>
          <LogoutOutlined />
          <span>退出登录</span>
        </Space>
      </div>
    </div>
  );

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: <Link to="/dashboard">仪表盘</Link>,
    },
    {
      key: 'projects',
      icon: <ProjectOutlined />,
      label: <Link to="/projects">项目</Link>,
    },
    {
      key: 'tasks',
      icon: <CalendarOutlined />,
      label: <Link to="/tasks">任务</Link>,
    },
    {
      key: 'kanban',
      icon: <DashboardOutlined />,
      label: <Link to="/projects/1/board">看板</Link>,
    },
    {
      key: 'gantt',
      icon: <BarChartOutlined />,
      label: <Link to="/projects/1/gantt">甘特图</Link>,
    },
    {
      key: 'milestones',
      icon: <FlagOutlined />,
      label: <Link to="/projects/1/milestones">里程碑</Link>,
    },
    {
      key: 'files',
      icon: <FileOutlined />,
      label: <Link to="/projects/1/files">文件</Link>,
    },
    {
      key: 'notifications',
      icon: <BellOutlined />,
      label: <Link to="/notifications">通知</Link>,
    },
    {
      key: 'reports',
      icon: <BarChartOutlined />,
      label: <Link to="/reports">报表</Link>,
    },
    {
      key: 'time-tracking',
      icon: <ClockCircleOutlined />,
      label: <Link to="/time-tracking">工时跟踪</Link>,
    },
  ];

  return (
    <Layout className="h-screen">
      {/* 移动端抽屉菜单 */}
      {isMobile && (
        <Drawer
          title="ProjectHub"
          placement="left"
          onClose={() => setMobileMenuVisible(false)}
          open={mobileMenuVisible}
          width={250}
        >
          <Menu
            theme="light"
            mode="inline"
            defaultSelectedKeys={['dashboard']}
            items={menuItems}
          />
        </Drawer>
      )}

      {/* 桌面端侧边栏 */}
      {!isMobile && (
        <Sider trigger={null} collapsible collapsed={collapsed} className="shadow" style={{ background: '#001529' }}>
          <div className="h-16 flex items-center justify-center text-white text-xl font-bold">
            {collapsed ? 'PH' : 'ProjectHub'}
          </div>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={['dashboard']}
            items={menuItems}
          />
        </Sider>
      )}

      <Layout className="flex flex-col">
        <Header className="bg-white shadow flex items-center justify-between px-4">
          <div className="flex items-center">
            <Button
              type="text"
              icon={isMobile ? <MenuUnfoldOutlined /> : (collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />)}
              onClick={toggleCollapsed}
              className="text-lg"
            />
            {!isMobile && (
              <div className="ml-4 text-lg font-bold">ProjectHub</div>
            )}
          </div>
          <div className="flex items-center">
            <Dropdown overlay={notificationMenu} trigger={['click']} placement="bottomRight">
              <Badge count={unreadCount} overflowCount={99}>
                <Button icon={<BellOutlined />} type="text" className="text-lg" />
              </Badge>
            </Dropdown>
            <Dropdown overlay={userMenu} trigger={['click']} placement="bottomRight">
              <Avatar icon={<UserOutlined />} className="ml-4 cursor-pointer" />
            </Dropdown>
          </div>
        </Header>
        <Content className="flex-grow overflow-hidden p-4">
          <div className="h-full overflow-auto">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;