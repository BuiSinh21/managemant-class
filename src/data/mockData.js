import { SchoolStateSchema } from '../types/schemas';

const defaultState = {
  teachers: [
    { id: 't1', name: 'Nguyễn Văn A', subject: 'Toán', email: 'a@school.edu', phone: '0901234567' },
    { id: 't2', name: 'Trần Thị B', subject: 'Vật lý', email: 'b@school.edu', phone: '0902345678' },
    { id: 't3', name: 'Hoàng Văn C', subject: 'Hóa', email: 'c@school.edu', phone: '0903456789' },
  ],
  students: [
    { id: 's1', name: 'Lê Minh D', grade: '10', email: 'd@student.edu', status: 'active', enrolledCourseIds: ['c1', 'c2'] },
    { id: 's2', name: 'Phạm Thị E', grade: '11', email: 'e@student.edu', status: 'active', enrolledCourseIds: ['c2'] },
    { id: 's3', name: 'Trần Văn F', grade: '12', email: 'f@student.edu', status: 'inactive', enrolledCourseIds: ['c3'] },
  ],
  courses: [
    { id: 'c1', title: 'Toán nâng cao', code: 'MATH101', description: 'Chuẩn bị học sinh thi học sinh giỏi.', minStudents: 6, duration: '2 giờ', fee: 3500000 },
    { id: 'c2', title: 'Lập trình Python', code: 'CS102', description: 'Nhập môn lập trình và logic thuật toán.', minStudents: 5, duration: '2 giờ', fee: 4200000 },
    { id: 'c3', title: 'Hóa học nâng cao', code: 'CHEM103', description: 'Ôn tập Hóa học cho kỳ thi THPT.', minStudents: 4, duration: '2 giờ', fee: 3300000 },
  ],
  classes: [
    { id: 'cl1', name: 'Lớp 10A - Toán', courseId: 'c1', teacherId: 't1', room: 'r1', enrolledStudentIds: ['s1'] },
    { id: 'cl2', name: 'Lớp 11B - Python', courseId: 'c2', teacherId: 't1', room: 'r2', enrolledStudentIds: ['s1', 's2'] },
    { id: 'cl3', name: 'Lớp 12C - Hóa', courseId: 'c3', teacherId: 't3', room: 'r3', enrolledStudentIds: ['s3'] },
  ],
  schedule: [
    { id: 'sc1', classId: 'cl1', teacherId: 't1', day: 'Thứ 2', start: '08:00', end: '10:00', room: 'r1' },
    { id: 'sc2', classId: 'cl2', teacherId: 't1', day: 'Thứ 2', start: '08:00', end: '10:00', room: 'r2' },
    { id: 'sc3', classId: 'cl3', teacherId: 't3', day: 'Thứ 2', start: '08:00', end: '10:00', room: 'r3' },
    { id: 'sc4', classId: 'cl2', teacherId: 't1', day: 'Thứ 4', start: '10:30', end: '12:00', room: 'r2' },
  ],
  rooms: [
    { id: 'r1', name: 'Phòng A101', capacity: 30, equipment: ['Bảng trắng', 'Máy chiếu', 'Loa'] },
    { id: 'r2', name: 'Phòng B201', capacity: 25, equipment: ['Máy tính', 'Bảng trắng', 'Loa', 'Internet'] },
    { id: 'r3', name: 'Phòng C102', capacity: 35, equipment: ['Bảng trắng', 'Máy chiếu'] },
  ],
};

export const initialData = SchoolStateSchema.parse(defaultState);
