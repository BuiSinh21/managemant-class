import { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Tag, Space, Input as AntInput } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useSchoolStore } from '../../../store/useSchoolStore';

export default function RoomsMain() {
  const rooms = useSchoolStore(state => state.rooms);
  const addRoom = useSchoolStore(state => state.addRoom);
  const updateRoom = useSchoolStore(state => state.updateRoom);
  const deleteRoom = useSchoolStore(state => state.deleteRoom);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ current: 1, pageSize: 5 });

  const filteredRooms = useMemo(
    () => rooms.filter(room => room.name.toLowerCase().includes(search.toLowerCase())),
    [rooms, search]
  );

  const dataSource = useMemo(
    () =>
      filteredRooms.map(room => ({
        key: room.id,
        id: room.id,
        name: room.name,
        capacity: room.capacity,
        equipment: room.equipment,
      })),
    [filteredRooms]
  );

  const handleOpenModal = (room = null) => {
    if (room) {
      setEditingId(room.id);
      form.setFieldsValue({
        name: room.name,
        capacity: room.capacity,
        equipment: room.equipment.join(', '),
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    const equipment = values.equipment.split(',').map(e => e.trim()).filter(Boolean);

    if (editingId) {
      updateRoom(editingId, { name: values.name, capacity: values.capacity, equipment });
    } else {
      const newId = `r${Date.now()}`;
      addRoom({ id: newId, name: values.name, capacity: values.capacity, equipment });
    }
    setIsModalOpen(false);
  };

  const columns = [
    { title: 'Tên phòng', dataIndex: 'name', key: 'name' },
    { title: 'Sức chứa', dataIndex: 'capacity', key: 'capacity', render: cap => <Tag color="blue">{cap} người</Tag> },
    {
      title: 'Thiết bị',
      dataIndex: 'equipment',
      key: 'equipment',
      render: equipment => (
        <Space wrap>
          {equipment.map(item => (
            <Tag key={item} color="cyan">{item}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          <Button danger icon={<DeleteOutlined />} onClick={() => deleteRoom(record.id)} />
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">Quản lý phòng học</h2>
          <p className="text-slate-600">Danh sách phòng học, thiết bị và sức chứa.</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
          Thêm phòng
        </Button>
      </div>

      <AntInput.Search
        placeholder="Tìm kiếm phòng..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ maxWidth: 300 }}
      />

      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={pagination}
        onChange={(newPagination) => setPagination(newPagination)}
      />

      <Modal
        title={editingId ? 'Chỉnh sửa phòng' : 'Thêm phòng mới'}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item label="Tên phòng" name="name" rules={[{ required: true, message: 'Vui lòng nhập tên phòng' }]}>
            <Input placeholder="Ví dụ: Phòng A101" />
          </Form.Item>
          <Form.Item label="Sức chứa (người)" name="capacity" rules={[{ required: true, message: 'Vui lòng nhập sức chứa' }]}>
            <InputNumber min={1} />
          </Form.Item>
          <Form.Item label="Thiết bị (phân cách bằng dấu phẩy)" name="equipment">
            <Input placeholder="Ví dụ: Bảng trắng, Máy chiếu, Loa" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
