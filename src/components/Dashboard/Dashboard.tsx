import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { UsersIcon, ClockIcon, CalendarIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';
import { employees, timeEntries, leaveRequests } from '../../data/mockData';

const stats = [
  {
    name: 'Total Employees',
    value: employees.length,
    icon: UsersIcon,
    change: '+2.5%',
    changeType: 'positive'
  },
  {
    name: 'Present Today',
    value: timeEntries.length,
    icon: ClockIcon,
    change: '+5.1%',
    changeType: 'positive'
  },
  {
    name: 'Pending Leaves',
    value: leaveRequests.filter(l => l.status === 'pending').length,
    icon: CalendarIcon,
    change: '-1.2%',
    changeType: 'negative'
  },
  {
    name: 'Payroll This Month',
    value: '$45,230',
    icon: CurrencyDollarIcon,
    change: '+8.3%',
    changeType: 'positive'
  }
];

const departmentData = [
  { name: 'Technology', employees: 12, color: '#3B82F6' },
  { name: 'Product', employees: 8, color: '#0D9488' },
  { name: 'Design', employees: 6, color: '#EA580C' },
  { name: 'Marketing', employees: 5, color: '#DC2626' }
];

const attendanceData = [
  { day: 'Mon', present: 28, absent: 2 },
  { day: 'Tue', present: 30, absent: 0 },
  { day: 'Wed', present: 27, absent: 3 },
  { day: 'Thu', present: 29, absent: 1 },
  { day: 'Fri', present: 25, absent: 5 }
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <p className={`text-sm mt-2 ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Distribution</h3>
          <div className="flex justify-center">
            <PieChart width={300} height={250}>
              <Pie
                data={departmentData}
                cx={150}
                cy={125}
                outerRadius={80}
                dataKey="employees"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>
        </div>

        {/* Weekly Attendance */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Attendance</h3>
          <BarChart width={400} height={250} data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="present" fill="#3B82F6" name="Present" />
            <Bar dataKey="absent" fill="#EF4444" name="Absent" />
          </BarChart>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-gray-900">John Doe submitted a leave request</p>
              <p className="text-xs text-gray-500">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-gray-900">Payroll processed for December</p>
              <p className="text-xs text-gray-500">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm text-gray-900">New task assigned to Jane Smith</p>
              <p className="text-xs text-gray-500">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}