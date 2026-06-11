import { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, Tag, Space, Tooltip } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useSchoolStore } from '../../../store/useSchoolStore';

export default function TeachersMain() {
  const teachers = useSchoolStore(state => state.teachers);
  const classes = useSchoolStore(state => state.classes);
  const addTeacher = useSchoolStore(state => state.addTeacher);
  const updateTeacher = useSchoolStore(state => state.updateTeacher);
  const deleteTeacher = useSchoolStore(state => state.deleteTeacher);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 5 });

  const filteredTeachers = useMemo(
    () =>
      teachers.filter(
        teacher =>
          teacher.name.toLowerCase().includes(search.toLowerCase()) ||
          teacher.subject.toLowerCase().includes(search.toLowerCase()) ||
          teacher.email.toLowerCase().includes(search.toLowerCase())
      ),
    [teachers, search]
  );

  const dataSource = useMemo(
    () =>
      filteredTeachers.map(teacher => ({
        key: teacher.id,
        id: teacher.id,
        name: teacher.name,
        subject: teacher.subject,
        email: teacher.email,
        phone: teacher.phone,
        classCount: classes.filter(cls => cls.teacherId === teacher.id).length,
      })),
    [filteredTeachers, classes]
  );

  const handleOpenModal = (teacher = null) => {
    if (teacher) {
      setEditingId(teacher.id);
      form.setFieldsValue({
        name: teacher.name,
        subject: teacher.subject,
        email: teacher.email,
        phone: teacher.phone,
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
      updateTeacher(editingId, values);
    } else {
      const newId = `t${Date.now()}`;
      addTeacher({ id: newId, ...values });
    }
    setIsModalOpen(false);
  };

  const columns = [
    { title: 'Tên giảng viên', dataIndex: 'name', key: 'name' },
    { title: 'Môn dạy', dataIndex: 'subject', key: 'subject' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Điện thoại', dataIndex: 'phone', key: 'phone' },
    {
      title: 'Số lớp',
      dataIndex: 'classCount',
      key: 'classCount',
      render: count => <Tag color="blue">{count}</Tag>,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          </Tooltip>
          <Tooltip title="Xóa">
            <Button danger icon={<DeleteOutlined />} onClick={() => deleteTeacher(record.id)} />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 24, fontWeight: 600, margin: '0 0 8px' }}>Quản lý giảng viên</h2>
          <p style={{ color: '#666' }}>Danh sách giảng viên và số lớp hiện tại.</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
          Thêm giảng viên
        </Button>
      </div>

      <Input
        placeholder="Tìm kiếm theo tên, môn dạy hoặc email..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ maxWidth: 400 }}
      />

      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={pagination}
        onChange={(newPagination) => setPagination(newPagination)}
        size="middle"
      />

      <Modal
        title={editingId ? 'Chỉnh sửa giảng viên' : 'Thêm giảng viên mới'}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        okText={editingId ? 'Cập nhật' : 'Thêm'}
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Tên giảng viên" name="name" rules={[{ required: true, message: 'Vui lòng nhập tên' }]}>
            <Input placeholder="Ví dụ: Nguyễn Văn A" />
          </Form.Item>
          <Form.Item label="Môn dạy" name="subject" rules={[{ required: true, message: 'Vui lòng nhập môn dạy' }]}>
            <Input placeholder="Ví dụ: Toán" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Vui lòng nhập email' },
              { type: 'email', message: 'Email không hợp lệ' },
            ]}
          >
            <Input placeholder="example@school.edu" />
          </Form.Item>
          <Form.Item label="Điện thoại" name="phone" rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}>
            <Input placeholder="0901234567" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
