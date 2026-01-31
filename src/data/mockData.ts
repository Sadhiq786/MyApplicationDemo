import { Employee, TimeEntry, LeaveRequest, Task, Notification, HikeRequest } from '../types';

export const employees: Employee[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@company.com',
    position: 'Software Engineer',
    department: 'Technology',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    salary: 75000,
    joinDate: '2023-01-15',
    status: 'active',
    phone: '+1-555-0123',
    address: '123 Main St, City, State 12345',
    emergencyContact: '+1-555-0124'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    position: 'Product Manager',
    department: 'Product',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    salary: 85000,
    joinDate: '2022-11-20',
    status: 'active',
    phone: '+1-555-0125',
    address: '456 Oak Ave, City, State 12345',
    emergencyContact: '+1-555-0126'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@company.com',
    position: 'UX Designer',
    department: 'Design',
    avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150',
    salary: 70000,
    joinDate: '2023-03-10',
    status: 'active',
    phone: '+1-555-0127',
    address: '789 Pine St, City, State 12345',
    emergencyContact: '+1-555-0128'
  }
];

export const timeEntries: TimeEntry[] = [
  {
    id: '1',
    employeeId: '1',
    date: '2024-01-08',
    punchIn: '09:00',
    punchOut: '17:30',
    totalHours: 8.5,
    status: 'present'
  },
  {
    id: '2',
    employeeId: '2',
    date: '2024-01-08',
    punchIn: '08:45',
    punchOut: '17:15',
    totalHours: 8.5,
    status: 'present'
  }
];

export const leaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employeeId: '1',
    employeeName: 'John Doe',
    leaveType: 'Sick Leave',
    startDate: '2024-01-15',
    endDate: '2024-01-17',
    reason: 'Medical treatment',
    status: 'pending',
    appliedDate: '2024-01-08'
  },
  {
    id: '2',
    employeeId: '2',
    employeeName: 'Jane Smith',
    leaveType: 'Vacation',
    startDate: '2024-02-01',
    endDate: '2024-02-05',
    reason: 'Family vacation',
    status: 'approved',
    appliedDate: '2024-01-05'
  }
];

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Complete Q1 Performance Reviews',
    description: 'Review and evaluate all team member performances for Q1',
    assignedTo: '2',
    assignedBy: 'HR Manager',
    priority: 'high',
    status: 'in-progress',
    dueDate: '2024-01-20',
    createdDate: '2024-01-05'
  },
  {
    id: '2',
    title: 'Update Employee Handbook',
    description: 'Revise company policies and procedures',
    assignedTo: '1',
    assignedBy: 'HR Manager',
    priority: 'medium',
    status: 'pending',
    dueDate: '2024-01-25',
    createdDate: '2024-01-08'
  }
];

export const notifications: Notification[] = [
  {
    id: '1',
    type: 'leave',
    title: 'New Leave Request',
    message: 'John Doe has submitted a sick leave request for Jan 15-17',
    timestamp: '2024-01-08T10:30:00Z',
    read: false
  },
  {
    id: '2',
    type: 'onboarding',
    title: 'New Employee Onboarding',
    message: 'Sarah Wilson will be joining the Design team on Jan 15',
    timestamp: '2024-01-08T09:15:00Z',
    read: false
  }
];

export const hikeRequests: HikeRequest[] = [
  {
    id: '1',
    employeeId: '1',
    employeeName: 'John Doe',
    currentSalary: 75000,
    requestedSalary: 85000,
    reason: 'Completed major project milestones and acquired new skills',
    status: 'pending',
    requestDate: '2024-01-05'
  }
];