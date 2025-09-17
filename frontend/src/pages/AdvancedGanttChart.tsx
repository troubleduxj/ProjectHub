import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Typography, 
  Button, 
  Space, 
  Dropdown,
  Menu,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  message,
  Tag,
  Switch,
  Table,
  Tabs
} from 'antd';
import { 
  CalendarOutlined, 
  ExpandOutlined, 
  PrinterOutlined,
  DownloadOutlined,
  SettingOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  LinkOutlined,
  FlagOutlined,
  HistoryOutlined,
  SaveOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import GanttComponent from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';
import { useParams } from 'react-router-dom';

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

// 扩展Task接口以包含额外的属性
interface GanttTask extends Task {
  priority: 'low' | 'normal' | 'high' | 'critical';
  assignee: string;
  milestone?: boolean;
  baselineStart?: Date;
  baselineEnd?: Date;
}

interface BaselineComparison {
  id: string;
  title: string;
  plannedStart?: string;
  plannedEnd?: string;
  actualStart?: string;
  actualEnd?: string;
  status: string;
}

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;
const { TabPane } = Tabs;

const AdvancedGanttChart: React.FC = () => {
  const { id } = useParams();
  const [tasks, setTasks] = useState<GanttTask[]>([]);
  const [viewMode, setViewMode] = useState<any>('Month');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<GanttTask | null>(null);
  const [form] = Form.useForm();
  const [showDependencies, setShowDependencies] = useState(true);
  const [showBaselines, setShowBaselines] = useState(true);
  const [showMilestones, setShowMilestones] = useState(true);
  const [baselineComparisons, setBaselineComparisons] = useState<BaselineComparison[]>([]);
  const [isBaselineModalVisible, setIsBaselineModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('gantt');

  // 模拟任务数据
  const mockTasks: GanttTask[] = [
    {
      id: '1',
      name: '项目规划',
      start: new Date(2024, 11, 1),
      end: new Date(2024, 11, 7),
      progress: 100,
      dependencies: [],
      type: 'task',
      isDisabled: false,
      project: 'project-1',
      priority: 'high',
      assignee: '张三',
      milestone: false,
      baselineStart: new Date(2024, 11, 1),
      baselineEnd: new Date(2024, 11, 7)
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
      project: 'project-1',
      priority: 'high',
      assignee: '李四',
      milestone: false,
      baselineStart: new Date(2024, 11, 8),
      baselineEnd: new Date(2024, 11, 15)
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
      project: 'project-1',
      priority: 'critical',
      assignee: '王五',
      milestone: false,
      baselineStart: new Date(2024, 11, 16),
      baselineEnd: new Date(2024, 11, 25)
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
      project: 'project-1',
      priority: 'normal',
      assignee: '赵六',
      milestone: false,
      baselineStart: new Date(2024, 11, 20),
      baselineEnd: new Date(2025, 0, 8)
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
      project: 'project-1',
      priority: 'normal',
      assignee: '钱七',
      milestone: false,
      baselineStart: new Date(2024, 11, 20),
      baselineEnd: new Date(2025, 0, 12)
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
      project: 'project-1',
      priority: 'high',
      assignee: '孙八',
      milestone: false,
      baselineStart: new Date(2025, 0, 8),
      baselineEnd: new Date(2025, 0, 25)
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
      project: 'project-1',
      priority: 'critical',
      assignee: '张三',
      milestone: true,
      baselineStart: new Date(2025, 0, 25),
      baselineEnd: new Date(2025, 0, 30)
    }
  ];

  // 模拟基线对比数据
  const mockBaselineComparisons: BaselineComparison[] = [
    {
      id: '1',
      title: '项目规划',
      plannedStart: '2024-12-01',
      plannedEnd: '2024-12-07',
      actualStart: '2024-12-01',
      actualEnd: '2024-12-07',
      status: '按时完成'
    },
    {
      id: '2',
      title: '需求分析',
      plannedStart: '2024-12-08',
      plannedEnd: '2024-12-15',
      actualStart: '2024-12-08',
      actualEnd: '2024-12-15',
      status: '按时完成'
    },
    {
      id: '3',
      title: '系统设计',
      plannedStart: '2024-12-16',
      plannedEnd: '2024-12-25',
      actualStart: '2024-12-16',
      actualEnd: '2024-12-25',
      status: '按时进行'
    },
    {
      id: '4',
      title: '前端开发',
      plannedStart: '2024-12-20',
      plannedEnd: '2025-01-08',
      actualStart: '2024-12-20',
      actualEnd: '2025-01-10',
      status: '延期2天'
    },
    {
      id: '5',
      title: '后端开发',
      plannedStart: '2024-12-20',
      plannedEnd: '2025-01-12',
      actualStart: '2024-12-20',
      actualEnd: '2025-01-15',
      status: '延期3天'
    }
  ];

  useEffect(() => {
    setTasks(mockTasks);
    setBaselineComparisons(mockBaselineComparisons);
  }, []);

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      low: 'green',
      normal: 'blue',
      high: 'orange',
      critical: 'red',
    };
    return colors[priority] || 'default';
  };

  const getPriorityText = (priority: string) => {
    const texts: Record<string, string> = {
      low: '低',
      normal: '普通',
      high: '高',
      critical: '紧急',
    };
    return texts[priority] || priority;
  };

  const handleTaskClick = (task: Task) => {
    console.log('Task clicked:', task);
  };

  const handleTaskDateChange = (task: Task, children: Task[]) => {
    console.log('Task date changed:', task, children);
    setTasks(tasks.map(t => 
      t.id === task.id 
        ? { ...t, start: task.start, end: task.end } 
        : t
    ));
    message.success('任务时间已更新');
  };

  const handleProgressChange = (task: Task, children: Task[]) => {
    console.log('Task progress changed:', task, children);
    // 获取任务的实际进度值
    const progress = task.progress;
    setTasks(tasks.map(t => 
      t.id === task.id 
        ? { ...t, progress } 
        : t
    ));
    message.success('任务进度已更新');
  };

  const handleAddTask = () => {
    setEditingTask(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditTask = (task: GanttTask) => {
    setEditingTask(task);
    form.setFieldsValue({
      name: task.name,
      start: task.start,
      end: task.end,
      progress: task.progress,
      dependencies: task.dependencies,
      priority: task.priority,
      assignee: task.assignee,
      milestone: task.milestone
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
              dependencies: values.dependencies || [],
              priority: values.priority,
              assignee: values.assignee,
              milestone: values.milestone
            } 
          : t
      ));
      message.success('任务已更新');
    } else {
      // 添加新任务
      const newTask: GanttTask = {
        id: `${tasks.length + 1}`,
        name: values.name,
        start: values.start.toDate(),
        end: values.end.toDate(),
        progress: values.progress,
        dependencies: values.dependencies || [],
        type: 'task',
        isDisabled: false,
        project: 'project-1',
        priority: values.priority,
        assignee: values.assignee,
        milestone: values.milestone
      };
      setTasks([...tasks, newTask]);
      message.success('任务已添加');
    }
    setIsModalVisible(false);
  };

  const handleExport = (type: string) => {
    message.success(`${type}导出功能将在后续版本中实现`);
  };

  const handleCriticalPath = () => {
    message.success('关键路径分析功能将在后续版本中实现');
  };

  const handleBaselineCompare = () => {
    setIsBaselineModalVisible(true);
  };

  const handleSetBaseline = () => {
    message.success('基线设置功能将在后续版本中实现');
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

  // 基线对比表格列定义
  const baselineColumns = [
    {
      title: '任务名称',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: '计划开始',
      dataIndex: 'plannedStart',
      key: 'plannedStart',
    },
    {
      title: '计划结束',
      dataIndex: 'plannedEnd',
      key: 'plannedEnd',
    },
    {
      title: '实际开始',
      dataIndex: 'actualStart',
      key: 'actualStart',
    },
    {
      title: '实际结束',
      dataIndex: 'actualEnd',
      key: 'actualEnd',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        let color = 'blue';
        if (status.includes('延期')) {
          color = 'red';
        } else if (status.includes('提前')) {
          color = 'green';
        } else if (status.includes('按时')) {
          color = 'blue';
        }
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={2}>高级甘特图</Title>
          <Text type="secondary">项目任务计划和依赖关系管理</Text>
        </div>
        <Space>
          <Button icon={<PlusOutlined />} onClick={handleAddTask}>
            添加任务
          </Button>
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
                  key: 'image',
                  label: '导出为图片',
                  icon: <DownloadOutlined />,
                  onClick: () => handleExport('图片')
                }
              ]
            }}
          >
            <Button icon={<DownloadOutlined />}>
              导出
            </Button>
          </Dropdown>
          <Button icon={<SettingOutlined />}>
            视图设置
          </Button>
        </Space>
      </div>

      {/* 工具栏 */}
      <Card className="mb-6">
        <div className="flex flex-wrap items-center gap-4">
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
          <Button icon={<FlagOutlined />} onClick={handleCriticalPath}>
            关键路径
          </Button>
          <Button icon={<HistoryOutlined />} onClick={handleBaselineCompare}>
            基线对比
          </Button>
          <Button icon={<SaveOutlined />} onClick={handleSetBaseline}>
            设置基线
          </Button>
          <div className="flex items-center">
            <Text className="mr-2">依赖关系:</Text>
            <Switch 
              checked={showDependencies} 
              onChange={setShowDependencies} 
              size="small"
            />
          </div>
          <div className="flex items-center">
            <Text className="mr-2">基线:</Text>
            <Switch 
              checked={showBaselines} 
              onChange={setShowBaselines} 
              size="small"
            />
          </div>
          <div className="flex items-center">
            <Text className="mr-2">里程碑:</Text>
            <Switch 
              checked={showMilestones} 
              onChange={setShowMilestones} 
              size="small"
            />
          </div>
        </div>
      </Card>

      {/* 标签页内容 */}
      <Tabs activeKey={activeTab} onChange={setActiveTab} className="flex-grow overflow-hidden flex flex-col">
        <TabPane tab="甘特图" key="gantt" className="h-full">
          <Card className="h-full overflow-hidden flex flex-col">
            <div className="flex-grow overflow-hidden">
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
        </TabPane>
        
        <TabPane tab="基线对比" key="baseline" className="h-full">
          <Card className="h-full flex flex-col">
            <div className="flex-grow overflow-auto">
              <Table 
                dataSource={baselineComparisons} 
                columns={baselineColumns} 
                pagination={false}
                scroll={{ y: 500 }}
              />
            </div>
          </Card>
        </TabPane>
      </Tabs>

      {/* 任务编辑模态框 */}
      <Modal
        title={editingTask ? "编辑任务" : "添加任务"}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText={editingTask ? "更新" : "创建"}
        cancelText="取消"
        width={600}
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
          
          <div className="grid grid-cols-2 gap-4">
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
              label="优先级"
              name="priority"
              initialValue="normal"
            >
              <Select>
                <Option value="low">低优先级</Option>
                <Option value="normal">普通</Option>
                <Option value="high">高优先级</Option>
                <Option value="critical">紧急</Option>
              </Select>
            </Form.Item>
          </div>
          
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
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              label="负责人"
              name="assignee"
            >
              <Select placeholder="选择负责人">
                <Option value="张三">张三</Option>
                <Option value="李四">李四</Option>
                <Option value="王五">王五</Option>
                <Option value="赵六">赵六</Option>
                <Option value="钱七">钱七</Option>
                <Option value="孙八">孙八</Option>
              </Select>
            </Form.Item>
            
            <Form.Item
              label="里程碑"
              name="milestone"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
          </div>
        </Form>
      </Modal>

      {/* 基线对比模态框 */}
      <Modal
        title="基线对比分析"
        open={isBaselineModalVisible}
        onCancel={() => setIsBaselineModalVisible(false)}
        onOk={() => setIsBaselineModalVisible(false)}
        okText="关闭"
        width={800}
      >
        <div className="mb-4">
          <Text>基线对比分析可以帮助您了解项目进度与计划的偏差情况。</Text>
        </div>
        <Table 
          dataSource={baselineComparisons} 
          columns={baselineColumns} 
          pagination={false}
          scroll={{ y: 400 }}
        />
      </Modal>
    </div>
  );
};

export default AdvancedGanttChart;