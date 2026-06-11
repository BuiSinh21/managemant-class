import { z } from 'zod';

export const TeacherSchema = z.object({
  id: z.string(),
  name: z.string(),
  subject: z.string(),
  email: z.string().email(),
  phone: z.string(),
});

export const StudentSchema = z.object({
  id: z.string(),
  name: z.string(),
  grade: z.string(),
  email: z.string().email(),
  status: z.enum(['active', 'inactive']),
  enrolledCourseIds: z.array(z.string()),
});

export const CourseSchema = z.object({
  id: z.string(),
  title: z.string(),
  code: z.string(),
  description: z.string(),
  minStudents: z.number().int().nonnegative(),
  duration: z.string(),
  fee: z.number().int().nonnegative(),
});

export const ClassSchema = z.object({
  id: z.string(),
  name: z.string(),
  courseId: z.string(),
  teacherId: z.string(),
  room: z.string(),
  enrolledStudentIds: z.array(z.string()),
});

export const ScheduleSchema = z.object({
  id: z.string(),
  classId: z.string(),
  teacherId: z.string(),
  day: z.string(),
  start: z.string(),
  end: z.string(),
  room: z.string(),
});

export const RoomSchema = z.object({
  id: z.string(),
  name: z.string(),
  capacity: z.number().int().positive(),
  equipment: z.array(z.string()),
});

export const SchoolStateSchema = z.object({
  teachers: z.array(TeacherSchema),
  students: z.array(StudentSchema),
  courses: z.array(CourseSchema),
  classes: z.array(ClassSchema),
  schedule: z.array(ScheduleSchema),
  rooms: z.array(RoomSchema),
});
