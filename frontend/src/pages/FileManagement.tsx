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
  message,
  Table,
  Tabs,
  Upload,
  Tag,
  Row,
  Col,
  Statistic,
  Divider,
  List
} from 'antd';
import { 
  PlusOutlined,
  UploadOutlined,
  DownloadOutlined,
  DeleteOutlined,
  SearchOutlined,
  FileOutlined,
  FolderOutlined,
  EyeOutlined,
  FilterOutlined
} from '@ant-design/icons';
import { useParams } from 'react-router-dom';

const { Title, Text } = Typography;
const { Option } = Select;
const { TabPane } = Tabs;
const { Search } = Input;

interface FileItem {
  id: string;
  originalName: string;
  filename: string;
  mimeType: string;
  size: number;
  categoryId: string;
  createdAt: string;
  uploader: {
    fullName: string;
  };
}

interface FileStat {
  categoryId: string;
  _count: number;
}

const FileManagement: React.FC = () => {
  const { id } = useParams();
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [fileStats, setFileStats] = useState({
    totalFiles: 0,
    totalSize: 0,
    categories: [] as FileStat[]
  });

  // 模拟文件数据
  const mockFiles: FileItem[] = [
    {
      id: '1',
      originalName: '项目需求文档.docx',
      filename: '123456789-project-requirements.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      size: 1024000,
      categoryId: 'DOCUMENT',
      createdAt: '2024-12-01T10:00:00Z',
      uploader: {
        fullName: '张三'
      }
    },
    {
      id: '2',
      originalName: '系统设计图.png',
      filename: '123456790-system-design.png',
      mimeType: 'image/png',
      size: 2048000,
      categoryId: 'IMAGE',
      createdAt: '2024-12-02T14:30:00Z',
      uploader: {
        fullName: '李四'
      }
    },
    {
      id: '3',
      originalName: '数据库脚本.sql',
      filename: '123456791-database-script.sql',
      mimeType: 'application/sql',
      size: 512000,
      categoryId: 'CODE',
      createdAt: '2024-12-03T09:15:00Z',
      uploader: {
        fullName: '王五'
      }
    },
    {
      id: '4',
      originalName: '用户手册.pdf',
      filename: '123456792-user-manual.pdf',
      mimeType: 'application/pdf',
      size: 4096000,
      categoryId: 'DOCUMENT',
      createdAt: '2024-12-04T16:45:00Z',
      uploader: {
        fullName: '赵六'
      }
    }
  ];

  // 模拟统计数据
  const mockStats = {
    totalFiles: 4,
    totalSize: 7680000,
    categories: [
      { categoryId: 'DOCUMENT', _count: 2 },
      { categoryId: 'IMAGE', _count: 1 },
      { categoryId: 'CODE', _count: 1 }
    ] as FileStat[]
  };

  useEffect(() => {
    setFiles(mockFiles);
    setFileStats(mockStats);
  }, []);

  const getCategoryName = (categoryId: string) => {
    const categories: Record<string, string> = {
      'DOCUMENT': '文档',
      'IMAGE': '图片',
      'CODE': '代码',
      'VIDEO': '视频',
      'AUDIO': '音频',
      'OTHER': '其他'
    };
    return categories[categoryId] || categoryId;
  };

  const getCategoryColor = (categoryId: string) => {
    const colors: Record<string, string> = {
      'DOCUMENT': 'blue',
      'IMAGE': 'green',
      'CODE': 'red',
      'VIDEO': 'purple',
      'AUDIO': 'orange',
      'OTHER': 'gray'
    };
    return colors[categoryId] || 'default';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleUpload = () => {
    setIsModalVisible(true);
  };

  const handleDownload = (fileId: string) => {
    message.success('文件下载功能将在后续版本中实现');
  };

  const handleDelete = (fileId: string) => {
    setFiles(files.filter(f => f.id !== fileId));
    message.success('文件已删除');
  };

  const handlePreview = (fileId: string) => {
    message.success('文件预览功能将在后续版本中实现');
  };

  const handleFinish = (values: any) => {
    // 这里应该实现实际的文件上传逻辑
    message.success('文件上传功能将在后续版本中实现');
    setIsModalVisible(false);
  };

  // 文件表格列定义
  const columns = [
    {
      title: '文件名',
      dataIndex: 'originalName',
      key: 'originalName',
      render: (text: string, record: FileItem) => (
        <div className="flex items-center">
          <FileOutlined className="mr-2" />
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: '分类',
      dataIndex: 'categoryId',
      key: 'categoryId',
      render: (categoryId: string) => (
        <Tag color={getCategoryColor(categoryId)}>
          {getCategoryName(categoryId)}
        </Tag>
      ),
    },
    {
      title: '大小',
      dataIndex: 'size',
      key: 'size',
      render: (size: number) => formatFileSize(size),
    },
    {
      title: '上传者',
      dataIndex: ['uploader', 'fullName'],
      key: 'uploader',
    },
    {
      title: '上传时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt: string) => new Date(createdAt).toLocaleDateString(),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: FileItem) => (
        <Space size="middle">
          <Button 
            icon={<EyeOutlined />} 
            onClick={() => handlePreview(record.id)}
            size="small"
          >
            预览
          </Button>
          <Button 
            icon={<DownloadOutlined />} 
            onClick={() => handleDownload(record.id)}
            size="small"
          >
            下载
          </Button>
          <Button 
            icon={<DeleteOutlined />} 
            onClick={() => handleDelete(record.id)}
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
          <Title level={2}>文件管理</Title>
          <Text type="secondary">项目文件的上传、管理和共享</Text>
        </div>
        <Button type="primary" icon={<UploadOutlined />} onClick={handleUpload}>
          上传文件
        </Button>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="总文件数"
              value={fileStats.totalFiles}
              prefix={<FolderOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="总大小"
              value={formatFileSize(fileStats.totalSize)}
              prefix={<FileOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="分类数"
              value={fileStats.categories.length}
              prefix={<FilterOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* 分类统计 */}
      <Card className="mb-6">
        <Title level={4}>分类统计</Title>
        <div className="flex flex-wrap gap-4">
          {fileStats.categories.map((category: FileStat) => (
            <Tag 
              key={category.categoryId} 
              color={getCategoryColor(category.categoryId)}
              className="px-3 py-1 text-base"
            >
              {getCategoryName(category.categoryId)}: {category._count}
            </Tag>
          ))}
        </div>
      </Card>

      {/* 搜索和筛选 */}
      <Card className="mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <Search
            placeholder="搜索文件..."
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            onSearch={setSearchText}
            style={{ width: 300 }}
          />
          <Select 
            placeholder="文件分类" 
            style={{ width: 150 }}
            allowClear
          >
            <Option value="DOCUMENT">文档</Option>
            <Option value="IMAGE">图片</Option>
            <Option value="CODE">代码</Option>
            <Option value="VIDEO">视频</Option>
            <Option value="AUDIO">音频</Option>
            <Option value="OTHER">其他</Option>
          </Select>
          <Select 
            placeholder="上传者" 
            style={{ width: 150 }}
            allowClear
          >
            <Option value="张三">张三</Option>
            <Option value="李四">李四</Option>
            <Option value="王五">王五</Option>
            <Option value="赵六">赵六</Option>
          </Select>
        </div>
      </Card>

      {/* 文件列表 */}
      {/* 添加 flex-grow 和 overflow-hidden 类来确保正确的滚动行为 */}
      <div className="flex-grow overflow-hidden">
        <Card className="h-full flex flex-col">
          <div className="flex-grow overflow-auto">
            <Table 
              dataSource={files} 
              columns={columns} 
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
              }}
              scroll={{ x: 800 }}
            />
          </div>
        </Card>
      </div>

      {/* 文件上传模态框 */}
      <Modal
        title="上传文件"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText="上传"
        cancelText="取消"
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
        >
          <Form.Item
            label="选择文件"
            name="file"
            rules={[{ required: true, message: '请选择要上传的文件' }]}
          >
            <Upload.Dragger 
              name="file" 
              multiple={false}
              beforeUpload={() => false} // 阻止自动上传
            >
              <p className="ant-upload-drag-icon">
                <UploadOutlined />
              </p>
              <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
              <p className="ant-upload-hint">支持单个文件上传</p>
            </Upload.Dragger>
          </Form.Item>
          
          <Form.Item
            label="文件分类"
            name="category"
            initialValue="DOCUMENT"
          >
            <Select>
              <Option value="DOCUMENT">文档</Option>
              <Option value="IMAGE">图片</Option>
              <Option value="CODE">代码</Option>
              <Option value="VIDEO">视频</Option>
              <Option value="AUDIO">音频</Option>
              <Option value="OTHER">其他</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            label="描述"
            name="description"
          >
            <Input.TextArea placeholder="请输入文件描述" rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default FileManagement;