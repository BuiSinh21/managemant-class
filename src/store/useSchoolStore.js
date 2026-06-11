import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialData } from '../data/mockData';

export const useSchoolStore = create(
  persist(
    set => ({
      ...initialData,
      // Teachers
      addTeacher: teacher => set(state => ({ teachers: [...state.teachers, teacher] })),
      updateTeacher: (id, updates) =>
        set(state => ({
          teachers: state.teachers.map(t => (t.id === id ? { ...t, ...updates } : t)),
        })),
      deleteTeacher: id => set(state => ({ teachers: state.teachers.filter(t => t.id !== id) })),
      // Students
      addStudent: student => set(state => ({ students: [...state.students, student] })),
      updateStudent: (id, updates) =>
        set(state => ({
          students: state.students.map(s => (s.id === id ? { ...s, ...updates } : s)),
        })),
      deleteStudent: id => set(state => ({ students: state.students.filter(s => s.id !== id) })),
      // Courses
      addCourse: course => set(state => ({ courses: [...state.courses, course] })),
      updateCourse: (id, updates) =>
        set(state => ({
          courses: state.courses.map(c => (c.id === id ? { ...c, ...updates } : c)),
        })),
      deleteCourse: id => set(state => ({ courses: state.courses.filter(c => c.id !== id) })),
      // Classes
      addClass: classItem => set(state => ({ classes: [...state.classes, classItem] })),
      updateClass: (id, updates) =>
        set(state => ({
          classes: state.classes.map(cls => (cls.id === id ? { ...cls, ...updates } : cls)),
        })),
      deleteClass: id => set(state => ({ classes: state.classes.filter(cls => cls.id !== id) })),
      // Schedule
      addSchedule: scheduleItem => set(state => ({ schedule: [...state.schedule, scheduleItem] })),
      updateSchedule: (id, updates) =>
        set(state => ({
          schedule: state.schedule.map(item => (item.id === id ? { ...item, ...updates } : item)),
        })),
      deleteSchedule: id => set(state => ({ schedule: state.schedule.filter(item => item.id !== id) })),
      // Rooms
      addRoom: room => set(state => ({ rooms: [...state.rooms, room] })),
      updateRoom: (id, updates) =>
        set(state => ({
          rooms: state.rooms.map(r => (r.id === id ? { ...r, ...updates } : r)),
        })),
      deleteRoom: id => set(state => ({ rooms: state.rooms.filter(r => r.id !== id) })),
    }),
    {
      name: 'school-management-store',
      partialize: state => ({
        teachers: state.teachers,
        students: state.students,
        courses: state.courses,
        classes: state.classes,
        schedule: state.schedule,
        rooms: state.rooms,
      }),
    }
  )
);

