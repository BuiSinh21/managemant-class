import { useMemo } from 'react';
import { Table, Tag, Alert } from 'antd';
import { useSchoolStore } from '../../../store/useSchoolStore';

export default function ScheduleMain() {
  const schedule = useSchoolStore(state => state.schedule);
  const teachers = useSchoolStore(state => state.teachers);
  const classes = useSchoolStore(state => state.classes);
  const courses = useSchoolStore(state => state.courses);

  const scheduleItems = useMemo(() => {
    const teacherCount = {};
    const roomCount = {};

    schedule.forEach(item => {
      const teacherKey = `${item.teacherId}-${item.day}-${item.start}-${item.end}`;
      teacherCount[teacherKey] = (teacherCount[teacherKey] || 0) + 1;
      const roomKey = `${item.room}-${item.day}-${item.start}-${item.end}`;
      roomCount[roomKey] = (roomCount[roomKey] || 0) + 1;
    });

    return schedule.map(item => {
      const teacher = teachers.find(teacher => teacher.id === item.teacherId);
      const classItem = classes.find(cls => cls.id === item.classId);
      const course = courses.find(course => course.id === classItem?.courseId);
      const teacherConflict = teacherCount[`${item.teacherId}-${item.day}-${item.start}-${item.end}`] > 1;
      const roomConflict = roomCount[`${item.room}-${item.day}-${item.start}-${item.end}`] > 1;
      return {
        key: item.id,
        day: item.day,
        time: `${item.start} - ${item.end}`,
        className: classItem?.name || 'Chưa xác định',
        teacher: teacher?.name || 'Chưa xác định',
        room: item.room,
        course: course?.title || 'Chưa xác định',
        conflictTags: [
          teacherConflict && 'Giảng viên cùng giờ',
          roomConflict && 'Phòng trùng giờ',
        ].filter(Boolean),
      };
    });
  }, [schedule, teachers, classes, courses]);

  const hasConflict = scheduleItems.some(item => item.conflictTags.length > 0);

  const columns = [
    { title: 'Ngày', dataIndex: 'day', key: 'day' },
    { title: 'Giờ', dataIndex: 'time', key: 'time' },
    { title: 'Lớp', dataIndex: 'className', key: 'className' },
    { title: 'Giảng viên', dataIndex: 'teacher', key: 'teacher' },
    { title: 'Phòng', dataIndex: 'room', key: 'room' },
    { title: 'Khoá học', dataIndex: 'course', key: 'course' },
    {
      title: 'Cảnh báo', dataIndex: 'conflictTags', key: 'conflictTags',
      render: tags => tags.map(tag => <Tag color="error" key={tag}>{tag}</Tag>),
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">Lịch dạy</h2>
        <p className="text-slate-600">Xem lịch lớp và cảnh báo các xung đột giảng viên/phòng học.</p>
      </div>
      {hasConflict && (
        <Alert
          type="error"
          message="Phát hiện trùng lịch"
          description="Một số lớp hoặc giảng viên đang bị trùng lịch học. Kiểm tra chi tiết bảng bên dưới."
        />
      )}
      <Table columns={columns} dataSource={scheduleItems} pagination={{ pageSize: 5 }} />
    </div>
  );
}
