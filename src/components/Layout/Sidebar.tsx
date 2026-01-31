import React from 'react';
import {
  HomeIcon,
  UsersIcon,
  ClockIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  BellIcon
} from '@heroicons/react/24/outline';
import { clsx } from 'clsx';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

const navigation = [
  { name: 'Dashboard', icon: HomeIcon, id: 'dashboard' },
  { name: 'Employees', icon: UsersIcon, id: 'employees' },
  { name: 'Time Tracking', icon: ClockIcon, id: 'timetracking' },
  { name: 'Leave Management', icon: CalendarIcon, id: 'leaves' },
  { name: 'Payroll', icon: CurrencyDollarIcon, id: 'payroll' },
  { name: 'Tasks', icon: ClipboardDocumentListIcon, id: 'tasks' },
  { name: 'Performance', icon: ChartBarIcon, id: 'performance' },
  { name: 'Notifications', icon: BellIcon, id: 'notifications' },
  { name: 'Hike Requests', icon: BellIcon, id: 'hikes' }
];

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <div className="w-64 bg-white shadow-lg h-full">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900">HRM Pro</h1>
        <p className="text-sm text-gray-500">Human Resource Management</p>
      </div>
      
      <nav className="mt-6 px-3">
        {navigation.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={clsx(
              'group flex items-center px-3 py-3 text-sm font-medium rounded-lg w-full text-left mb-1 transition-all duration-200',
              currentView === item.id
                ? 'bg-blue-50 text-blue-700 shadow-md'
                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
            )}
          >
            <item.icon
              className={clsx(
                'mr-3 h-5 w-5 flex-shrink-0 transition-colors',
                currentView === item.id
                  ? 'text-blue-500'
                  : 'text-gray-400 group-hover:text-gray-500'
              )}
            />
            {item.name}
          </button>
        ))}
      </nav>
    </div>
  );
}