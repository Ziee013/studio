import { User, ClearanceOffice, ClearanceRequest, Notification } from './types';

// Mock Users
export const MOCK_USERS: User[] = [
  { id: 's1', name: 'John Doe', email: 'john@student.edu', role: 'student' },
  { id: 'i1', name: 'Ms. Library Admin', email: 'library@university.edu', role: 'instructor' },
  { id: 'i2', name: 'Mr. Finance', email: 'cashier@university.edu', role: 'instructor' },
];

// Mock Offices (Formerly Subjects)
export const MOCK_OFFICES: ClearanceOffice[] = [
  { id: 'off1', name: 'University Library', signatoryId: 'i1', signatoryName: 'Librarian' },
  { id: 'off2', name: 'Cashier Office', signatoryId: 'i2', signatoryName: 'University Cashier' },
  { id: 'off3', name: 'Course Clubs', signatoryId: 'i3', signatoryName: 'Club Adviser' },
  { id: 'off4', name: 'Student Council President', signatoryId: 'i4', signatoryName: 'USC President' },
  { id: 'off5', name: 'Program Head', signatoryId: 'i5', signatoryName: 'Department Head' },
];

// Initial state for Clearance Requests
export const INITIAL_CLEARANCES: ClearanceRequest[] = [
  {
    id: 'c1',
    studentId: 's1',
    studentName: 'John Doe',
    subjectId: 'off1',
    subjectName: 'University Library',
    status: 'pending',
    proofUrl: 'https://placehold.co/600x400',
    proofName: 'Library_Return_Form.pdf',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c2',
    studentId: 's1',
    studentName: 'John Doe',
    subjectId: 'off2',
    subjectName: 'Cashier Office',
    status: 'approved',
    remarks: 'No outstanding balances found.',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c3',
    studentId: 's1',
    studentName: 'John Doe',
    subjectId: 'off5',
    subjectName: 'Program Head',
    status: 'not_started',
    updatedAt: new Date().toISOString(),
  },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: 's1',
    title: 'Clearance Approved',
    message: 'Your clearance for Cashier Office has been approved.',
    read: false,
    timestamp: new Date().toISOString(),
  },
  {
    id: 'n2',
    userId: 'i1',
    title: 'New Request',
    message: 'John Doe submitted a clearance request for University Library.',
    read: false,
    timestamp: new Date().toISOString(),
  }
];
