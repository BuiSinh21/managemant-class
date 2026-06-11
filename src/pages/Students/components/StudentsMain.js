import { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, Select, Tag, Space, Tooltip } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useSchoolStore } from '../../../store/useSchoolStore';

export default function StudentsMain() {
  const students = useSchoolStore(state => state.students);
  const courses = useSchoolStore(state => state.courses);
  const addStudent = useSchoolStore(state => state.addStudent);
  const updateStudent = useSchoolStore(state => state.updateStudent);
  const deleteStudent = useSchoolStore(state => state.deleteStudent);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 5 });

  const filteredStudents = useMemo(
    () => students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.email.includes(search)),
    [students, search]
  );

  const dataSource = useMemo(
    () =>
      filteredStudents.map(student => ({
        key: student.id,
        id: student.id,
        name: student.name,
        grade: student.grade,
        email: student.email,
        status: student.status,
        courses: student.enrolledCourseIds.map(courseId => courses.find(c => c.id === courseId)?.title || 'Unknown'),
      })),
    [filteredStudents, courses]
  );

  const handleOpenModal = (student = null) => {
    if (student) {
      setEditingId(student.id);
      form.setFieldsValue({
        name: student.name,
        grade: student.grade,
        email: student.email,
        status: student.status,
        enrolledCourseIds: student.enrolledCourseIds,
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
      updateStudent(editingId, values);
    } else {
      const newId = `s${Date.now()}`;
      addStudent({ id: newId, ...values });
    }
    setIsModalOpen(false);
  };

  const columns = [
    { title: 'Tên học sinh', dataIndex: 'name', key: 'name' },
    { title: 'Khối', dataIndex: 'grade', key: 'grade' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: status => <Tag color={status === 'active' ? 'success' : 'default'}>{status === 'active' ? 'Hoạt động' : 'Tạm khóa'}</Tag>,
    },
    { title: 'Khoá học', dataIndex: 'courses', key: 'courses', render: courses => courses.join(', ') },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          <Button danger icon={<DeleteOutlined />} onClick={() => deleteStudent(record.id)} />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 600, margin: '0 0 8px' }}>Quản lý học sinh</h2>
          <p style={{ color: '#666' }}>Danh sách học sinh và khoá học đã đăng ký.</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
          Thêm học sinh
        </Button>
      </div>

      <Input
        placeholder="Tìm kiếm theo tên hoặc email..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ maxWidth: 400 }}
      />

      <Table columns={columns} dataSource={dataSource} pagination={pagination} onChange={setPagination} size="middle" />

      <Modal
        title={editingId ? 'Chỉnh sửa học sinh' : 'Thêm học sinh mới'}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Tên học sinh" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Khối" name="grade" rules={[{ required: true }]}>
            <Input placeholder="10, 11, 12" />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Trạng thái" name="status" rules={[{ required: true }]}>
            <Select options={[{ label: 'Hoạt động', value: 'active' }, { label: 'Tạm khóa', value: 'inactive' }]} />
          </Form.Item>
          <Form.Item label="Khoá học" name="enrolledCourseIds">
            <Select mode="multiple" options={courses.map(c => ({ label: c.title, value: c.id }))} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

