import { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Tag, Space, Tooltip } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useSchoolStore } from '../../../store/useSchoolStore';

export default function CoursesMain() {
  const courses = useSchoolStore(state => state.courses);
  const classes = useSchoolStore(state => state.classes);
  const addCourse = useSchoolStore(state => state.addCourse);
  const updateCourse = useSchoolStore(state => state.updateCourse);
  const deleteCourse = useSchoolStore(state => state.deleteCourse);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 5 });

  const filteredCourses = useMemo(
    () => courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.code.includes(search)),
    [courses, search]
  );

  const dataSource = useMemo(
    () =>
      filteredCourses.map(course => {
        const enrolled = classes.filter(cls => cls.courseId === course.id).reduce((sum, cls) => sum + cls.enrolledStudentIds.length, 0);
        return {
          key: course.id,
          id: course.id,
          title: course.title,
          code: course.code,
          minStudents: course.minStudents,
          enrolled,
          status: enrolled >= course.minStudents,
        };
      }),
    [filteredCourses, classes]
  );

  const handleOpenModal = (course = null) => {
    if (course) {
      setEditingId(course.id);
      form.setFieldsValue({
        title: course.title,
        code: course.code,
        description: course.description,
        minStudents: course.minStudents,
        fee: course.fee,
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    if (editingId) {
      updateCourse(editingId, values);
    } else {
      const newId = `c${Date.now()}`;
      addCourse({ id: newId, duration: '2 giờ', ...values });
    }
    setIsModalOpen(false);
  };

  const columns = [
    { title: 'Tên khoá', dataIndex: 'title', key: 'title' },
    { title: 'Mã', dataIndex: 'code', key: 'code' },
    { title: 'Tối thiểu', dataIndex: 'minStudents', key: 'minStudents', render: v => <Tag>{v} HS</Tag> },
    { title: 'Đã đăng ký', dataIndex: 'enrolled', key: 'enrolled' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: v => <Tag color={v ? 'success' : 'warning'}>{v ? 'Đủ' : 'Chưa đủ'}</Tag>,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          <Button danger icon={<DeleteOutlined />} onClick={() => deleteCourse(record.id)} />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 600, margin: '0 0 8px' }}>Quản lý khoá học</h2>
          <p style={{ color: '#666' }}>Danh sách khoá học và tình trạng đăng ký.</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
          Thêm khoá học
        </Button>
      </div>

      <Input
        placeholder="Tìm kiếm theo tên hoặc mã khoá..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ maxWidth: 400 }}
      />

      <Table columns={columns} dataSource={dataSource} pagination={pagination} onChange={setPagination} size="middle" />

      <Modal
        title={editingId ? 'Chỉnh sửa khoá học' : 'Thêm khoá học mới'}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Tên khoá" name="title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Mã khoá" name="code" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Mô tả" name="description">
            <Input.TextArea />
          </Form.Item>
          <Form.Item label="Số học sinh tối thiểu" name="minStudents" rules={[{ required: true }]}>
            <InputNumber min={1} />
          </Form.Item>
          <Form.Item label="Học phí" name="fee" rules={[{ required: true }]}>
            <InputNumber min={0} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
