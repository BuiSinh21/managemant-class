import { Table, Tag, Space } from 'antd';
import { useMemo } from 'react';
import { useSchoolStore } from '../../../store/useSchoolStore';

export default function ClassesMain() {
  const classes = useSchoolStore(state => state.classes);
  const teachers = useSchoolStore(state => state.teachers);
  const courses = useSchoolStore(state => state.courses);
  const schedule = useSchoolStore(state => state.schedule);

  const dataSource = useMemo(
    () =>
      classes.map(item => {
        const course = courses.find(course => course.id === item.courseId);
        const teacher = teachers.find(teacher => teacher.id === item.teacherId);
        const courseSchedules = schedule
          .filter(sc => sc.classId === item.id)
          .map(sc => `${sc.day} ${sc.start}-${sc.end}`);
        return {
          key: item.id,
          name: item.name,
          course: course?.title || 'Chưa xác định',
          teacher: teacher?.name || 'Chưa xác định',
          room: item.room,
          studentCount: item.enrolledStudentIds.length,
          minStudents: course?.minStudents || 0,
          schedule: courseSchedules.join(', '),
          status: item.enrolledStudentIds.length >= (course?.minStudents || 0),
        };
      }),
    [classes, courses, teachers, schedule]
  );

  const columns = [
    { title: 'Tên lớp', dataIndex: 'name', key: 'name' },
    { title: 'Khoá học', dataIndex: 'course', key: 'course' },
    { title: 'Giáo viên', dataIndex: 'teacher', key: 'teacher' },
    { title: 'Phòng', dataIndex: 'room', key: 'room' },
    {
      title: 'Số học sinh', dataIndex: 'studentCount', key: 'studentCount',
      render: count => <Tag color="blue">{count}</Tag>,
    },
    { title: 'Lịch học', dataIndex: 'schedule', key: 'schedule', width: 220 },
    {
      title: 'Trạng thái', dataIndex: 'status', key: 'status',
      render: value => (
        <Tag color={value ? 'success' : 'warning'}>{value ? 'Đủ đăng ký' : 'Chưa đủ đăng ký'}</Tag>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold">Quản lý lớp học</h2>
        <p className="text-slate-600">Quản lý lớp học, giáo viên, phòng và đăng ký học sinh.</p>
      </div>
      <Table columns={columns} dataSource={dataSource} pagination={{ pageSize: 5 }} />
    </div>
  );
}
