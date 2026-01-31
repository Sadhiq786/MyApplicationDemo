export interface Employee {
  id: string;
  name: string;
  email: string;
  position: string;
  department: string;
  avatar: string;
  salary: number;
  joinDate: string;
  status: 'active' | 'inactive';
  phone: string;
  address: string;
  emergencyContact: string;
}

export interface TimeEntry {
  id: string;
  employeeId: string;
  date: string;
  punchIn: string;
  punchOut: string | null;
  totalHours: number;
  status: 'present' | 'absent' | 'late';
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedBy: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: string;
  createdDate: string;
}

export interface Notification {
  id: string;
  type: 'leave' | 'task' | 'payroll' | 'onboarding' | 'performance';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface HikeRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  currentSalary: number;
  requestedSalary: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  requestDate: string;
}