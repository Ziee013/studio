import { User, Subject, ClearanceRequest, Notification, ClearanceStatus } from './types';

// Mock Users
export const MOCK_USERS: User[] = [
  { id: 's1', name: 'John Doe', email: 'john@student.edu', role: 'student' },
  { id: 'i1', name: 'Dr. Smith', email: 'smith@faculty.edu', role: 'instructor' },
  { id: 'i2', name: 'Prof. Garcia', email: 'garcia@faculty.edu', role: 'instructor' },
];

// Mock Subjects
export const MOCK_SUBJECTS: Subject[] = [
  { id: 'sub1', name: 'Advanced Mathematics', instructorId: 'i1', instructorName: 'Dr. Smith' },
  { id: 'sub2', name: 'Computer Science 101', instructorId: 'i1', instructorName: 'Dr. Smith' },
  { id: 'sub3', name: 'Microeconomics', instructorId: 'i2', instructorName: 'Prof. Garcia' },
  { id: 'sub4', name: 'Literature & Arts', instructorId: 'i2', instructorName: 'Prof. Garcia' },
];

// Initial state for Clearance Requests
export const INITIAL_CLEARANCES: ClearanceRequest[] = [
  {
    id: 'c1',
    studentId: 's1',
    studentName: 'John Doe',
    subjectId: 'sub1',
    subjectName: 'Advanced Mathematics',
    status: 'pending',
    proofUrl: 'https://placehold.co/600x400',
    proofName: 'FinalProject_Math.pdf',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c2',
    studentId: 's1',
    studentName: 'John Doe',
    subjectId: 'sub2',
    subjectName: 'Computer Science 101',
    status: 'approved',
    remarks: 'Great work on the lab reports!',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c3',
    studentId: 's1',
    studentName: 'John Doe',
    subjectId: 'sub3',
    subjectName: 'Microeconomics',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: 's1',
    title: 'Clearance Approved',
    message: 'Your clearance for Computer Science 101 has been approved.',
    read: false,
    timestamp: new Date().toISOString(),
  },
  {
    id: 'n2',
    userId: 'i1',
    title: 'New Request',
    message: 'John Doe submitted a clearance request for Advanced Mathematics.',
    read: false,
    timestamp: new Date().toISOString(),
  }
];