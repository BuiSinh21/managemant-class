import { useMemo } from 'react';
import { Card, Row, Col, Alert, Tag, Space } from 'antd';
import { useSchoolStore } from '../../../store/useSchoolStore';

export default function DashboardMain() {
  const teachers = useSchoolStore(state => state.teachers);
  const students = useSchoolStore(state => state.students);
  const courses = useSchoolStore(state => state.courses);
  const classes = useSchoolStore(state => state.classes);
  const schedule = useSchoolStore(state => state.schedule);

  const summary = useMemo(() => ({
    teachers: teachers.length,
    students: students.length,
    courses: courses.length,
    classes: classes.length,
  }), [teachers.length, students.length, courses.length, classes.length]);

  const courseWarnings = useMemo(() => {
    return courses
      .map(course => {
        const enrolled = classes
          .filter(cls => cls.courseId === course.id)
          .reduce((acc, cls) => acc + cls.enrolledStudentIds.length, 0);
        return { ...course, enrolled };
      })
      .filter(course => course.enrolled < course.minStudents);
  }, [courses, classes]);

  const conflictGroups = useMemo(() => {
    const teacherMap = {};
    const roomMap = {};

    schedule.forEach(item => {
      const teacherKey = `${item.teacherId}-${item.day}-${item.start}-${item.end}`;
      teacherMap[teacherKey] = (teacherMap[teacherKey] || 0) + 1;
      const roomKey = `${item.room}-${item.day}-${item.start}-${item.end}`;
      roomMap[roomKey] = (roomMap[roomKey] || 0) + 1;
    });

    const teacherConflicts = schedule.filter(item => teacherMap[`${item.teacherId}-${item.day}-${item.start}-${item.end}`] > 1);
    const roomConflicts = schedule.filter(item => roomMap[`${item.room}-${item.day}-${item.start}-${item.end}`] > 1);

    return { teacherConflicts, roomConflicts };
  }, [schedule]);

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <p className="text-slate-600">Tổng quan dữ liệu và cảnh báo lịch học trùng.</p>
      </div>

      <Row gutter={[20, 20]}>
        <Col xs={24} md={6}>
          <Card className="rounded-3xl" bordered={false}>
            <p className="text-slate-500">Giảng viên</p>
            <p className="text-3xl font-bold">{summary.teachers}</p>
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card className="rounded-3xl" bordered={false}>
            <p className="text-slate-500">Học sinh</p>
            <p className="text-3xl font-bold">{summary.students}</p>
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card className="rounded-3xl" bordered={false}>
            <p className="text-slate-500">Khoá học</p>
            <p className="text-3xl font-bold">{summary.courses}</p>
          </Card>
        </Col>
        <Col xs={24} md={6}>
          <Card className="rounded-3xl" bordered={false}>
            <p className="text-slate-500">Lớp học</p>
            <p className="text-3xl font-bold">{summary.classes}</p>
          </Card>
        </Col>
      </Row>

      <Space direction="vertical" size="middle" className="w-full">
        {courseWarnings.length > 0 && (
          <Alert
            message="Cảnh báo khoá học chưa đủ đăng ký"
            description={
              <div>
                {courseWarnings.map(course => (
                  <Tag key={course.id} color="warning">
                    {course.title} ({course.enrolled}/{course.minStudents})
                  </Tag>
                ))}
              </div>
            }
            type="warning"
            showIcon
          />
        )}

        {(conflictGroups.teacherConflicts.length > 0 || conflictGroups.roomConflicts.length > 0) && (
          <Alert
            message="Cảnh báo lịch trùng"
            description={
              <div className="space-y-2">
                {conflictGroups.teacherConflicts.length > 0 && (
                  <p className="m-0">Có giảng viên dạy trùng giờ trong lịch: {conflictGroups.teacherConflicts.length} mục.</p>
                )}
                {conflictGroups.roomConflicts.length > 0 && (
                  <p className="m-0">Có phòng học bị trùng lịch: {conflictGroups.roomConflicts.length} mục.</p>
                )}
              </div>
            }
            type="error"
            showIcon
          />
        )}
      </Space>
    </div>
  );
}
