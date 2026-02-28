export type Role = 'student' | 'instructor';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Subject = {
  id: string;
  name: string;
  instructorId: string;
  instructorName: string;
};

export type ClearanceStatus = 'not_started' | 'pending' | 'approved' | 'denied';

export type ClearanceRequest = {
  id: string;
  studentId: string;
  studentName: string;
  subjectId: string;
  subjectName: string;
  status: ClearanceStatus;
  remarks?: string;
  proofUrl?: string;
  proofName?: string;
  updatedAt: string;
};

export type Notification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
};