import React, { useState } from 'react';
import { Card, Typography, Button, Space, DatePicker, Select, Modal, Form, Input, message } from 'antd';
import { 
  CalendarOutlined, 
  ExpandOutlined, 
  PrinterOutlined, 
  DownloadOutlined,
  SettingOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined
} from '@ant-design/icons';
import GanttComponent from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';

// 从gantt-task-react中解构出我们需要的组件
const { Gantt } = GanttComponent;

// 定义Task类型
interface Task {
  id: string;
  name: string;
  start: Date;
  end: Date;
  progress: number;
  dependencies?: string[];
  type: 'task' | 'milestone' | 'project';
  isDisabled?: boolean;
  project?: string;
  styles?: {
    backgroundColor?: string;
    backgroundSelectedColor?: string;
    progressColor?: string;
    progressSelectedColor?: string;
  };
}

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

// 模拟任务数据
const mockTasks: Task[] = [
  {
    id: '1',
    name: '项目规划',
    start: new Date(2024, 11, 1),
    end: new Date(2024, 11, 7),
    progress: 100,
    dependencies: [],
    type: 'task',
    isDisabled: false,
    project: 'project-1'
  },
  {
    id: '2',
    name: '需求分析',
    start: new Date(2024, 11, 8),
    end: new Date(2024, 11, 15),
    progress: 100,
    dependencies: ['1'],
    type: 'task',
    isDisabled: false,
    project: 'project-1'
  },
  {
    id: '3',
    name: '系统设计',
    start: new Date(2024, 11, 16),
    end: new Date(2024, 11, 25),
    progress: 80,
    dependencies: ['2'],
    type: 'task',
    isDisabled: false,
    project: 'project-1'
  },
  {
    id: '4',
    name: '前端开发',
    start: new Date(2024, 11, 20),
    end: new Date(2025, 0, 10),
    progress: 40,
    dependencies: ['3'],
    type: 'task',
    isDisabled: false,
    project: 'project-1'
  },
  {
    id: '5',
    name: '后端开发',
    start: new Date(2024, 11, 20),
    end: new Date(2025, 0, 15),
    progress: 30,
    dependencies: ['3'],
    type: 'task',
    isDisabled: false,
    project: 'project-1'
  },
  {
    id: '6',
    name: '测试',
    start: new Date(2025, 0, 10),
    end: new Date(2025, 0, 25),
    progress: 0,
    dependencies: ['4', '5'],
    type: 'task',
    isDisabled: false,
    project: 'project-1'
  },
  {
    id: '7',
    name: '部署上线',
    start: new Date(2025, 0, 25),
    end: new Date(2025, 0, 30),
    progress: 0,
    dependencies: ['6'],
    type: 'task',
    isDisabled: false,
    project: 'project-1'
  }
];

const GanttChart: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [viewMode, setViewMode] = useState<any>('Month');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [form] = Form.useForm();

  const handleTaskClick = (task: Task) => {
    console.log('Task clicked:', task);
  };

  const handleTaskDateChange = (task: Task, children: Task[]) => {
    console.log('Task date changed:', task, children);
    // 这里应该根据需要处理日期变更
    message.success('任务时间已更新');
  };

  const handleProgressChange = (task: Task, children: Task[]) => {
    console.log('Task progress changed:', task, children);
    // 这里应该根据需要处理进度变更
    message.success('任务进度已更新');
  };

  const handleAddTask = () => {
    setEditingTask(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    form.setFieldsValue({
      name: task.name,
      start: task.start,
      end: task.end,
      progress: task.progress,
      dependencies: task.dependencies
    });
    setIsModalVisible(true);
  };

  const handleDeleteTask = (task: Task) => {
    setTasks(tasks.filter(t => t.id !== task.id));
    message.success('任务已删除');
  };

  const handleFinish = (values: any) => {
    if (editingTask) {
      // 编辑任务
      setTasks(tasks.map(t => 
        t.id === editingTask.id 
          ? { 
              ...t, 
              name: values.name,
              start: values.start.toDate(),
              end: values.end.toDate(),
              progress: values.progress,
              dependencies: values.dependencies || []
            } 
          : t
      ));
      message.success('任务已更新');
    } else {
      // 添加新任务
      const newTask: Task = {
        id: `${tasks.length + 1}`,
        name: values.name,
        start: values.start.toDate(),
        end: values.end.toDate(),
        progress: values.progress,
        dependencies: values.dependencies || [],
        type: 'task',
        isDisabled: false,
        project: 'project-1'
      };
      setTasks([...tasks, newTask]);
      message.success('任务已添加');
    }
    setIsModalVisible(false);
  };

  const handleViewModeChange = (mode: string) => {
    switch (mode) {
      case 'Day':
        setViewMode('Day');
        break;
      case 'Week':
        setViewMode('Week');
        break;
      case 'Month':
        setViewMode('Month');
        break;
      case 'Quarter':
        setViewMode('QuarterYear');
        break;
      default:
        setViewMode('Month');
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>甘特图</Title>
          <Text type="secondary">可视化项目进度和任务依赖关系</Text>
        </div>
        <Space>
          <Button icon={<PlusOutlined />} onClick={handleAddTask}>
            添加任务
          </Button>
          <Button icon={<SettingOutlined />}>
            视图设置
          </Button>
          <Button icon={<PrinterOutlined />}>
            打印
          </Button>
          <Button icon={<DownloadOutlined />}>
            导出
          </Button>
        </Space>
      </div>

      {/* 工具栏 */}
      <Card className="mb-6">
        <Space size="middle" wrap>
          <RangePicker />
          <Select placeholder="选择项目" style={{ width: 200 }}>
            <Option value="all">全部项目</Option>
            <Option value="1">项目管理系统</Option>
            <Option value="2">客户管理系统</Option>
            <Option value="3">库存管理系统</Option>
          </Select>
          <Select 
            placeholder="视图类型" 
            value={viewMode} 
            style={{ width: 120 }}
            onChange={handleViewModeChange}
          >
            <Option value="Day">日视图</Option>
            <Option value="Week">周视图</Option>
            <Option value="Month">月视图</Option>
            <Option value="Quarter">季度视图</Option>
          </Select>
          <Button icon={<ExpandOutlined />}>
            全屏显示
          </Button>
        </Space>
      </Card>

      {/* 甘特图主体 */}
      <div className="flex-grow overflow-hidden">
        <Card className="h-full">
          <div className="h-full overflow-auto">
            <Gantt
              tasks={tasks}
              viewMode={viewMode}
              onDateChange={handleTaskDateChange}
              onProgressChange={handleProgressChange}
              onClick={handleTaskClick}
              listCellWidth="150px"
              columnWidth={60}
            />
          </div>
        </Card>
      </div>

      {/* 任务编辑模态框 */}
      <Modal
        title={editingTask ? "编辑任务" : "添加任务"}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText={editingTask ? "更新" : "创建"}
        cancelText="取消"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
        >
          <Form.Item
            label="任务名称"
            name="name"
            rules={[{ required: true, message: '请输入任务名称' }]}
          >
            <Input placeholder="请输入任务名称" />
          </Form.Item>
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label="开始日期"
              name="start"
              rules={[{ required: true, message: '请选择开始日期' }]}
            >
              <DatePicker className="w-full" />
            </Form.Item>
            
            <Form.Item
              label="结束日期"
              name="end"
              rules={[{ required: true, message: '请选择结束日期' }]}
            >
              <DatePicker className="w-full" />
            </Form.Item>
          </div>
          
          <Form.Item
            label="进度 (%)"
            name="progress"
            initialValue={0}
          >
            <Select>
              <Option value={0}>0%</Option>
              <Option value={25}>25%</Option>
              <Option value={50}>50%</Option>
              <Option value={75}>75%</Option>
              <Option value={100}>100%</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            label="依赖任务"
            name="dependencies"
          >
            <Select mode="tags" placeholder="选择依赖任务">
              {tasks.map(task => (
                <Option key={task.id} value={task.id}>
                  {task.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default GanttChart;