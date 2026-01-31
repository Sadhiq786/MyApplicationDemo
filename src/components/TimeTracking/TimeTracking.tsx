import React, { useState, useEffect } from 'react';
import { ClockIcon, PlayIcon, StopIcon } from '@heroicons/react/24/outline';
import { employees, timeEntries } from '../../data/mockData';
import { format } from 'date-fns';

export default function TimeTracking() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isPunchedIn, setIsPunchedIn] = useState(false);
  const [punchInTime, setPunchInTime] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePunchIn = () => {
    setIsPunchedIn(true);
    setPunchInTime(new Date());
  };

  const handlePunchOut = () => {
    setIsPunchedIn(false);
    setPunchInTime(null);
  };

  const getWorkingHours = () => {
    if (!punchInTime) return '0:00:00';
    const diff = currentTime.getTime() - punchInTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Time Tracking</h2>

      {/* Punch In/Out Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 mb-8 text-white">
        <div className="text-center">
          <ClockIcon className="h-16 w-16 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Current Time</h3>
          <p className="text-4xl font-mono mb-6">{format(currentTime, 'HH:mm:ss')}</p>
          <p className="text-lg mb-6">{format(currentTime, 'EEEE, MMMM do, yyyy')}</p>

          {isPunchedIn ? (
            <div>
              <p className="text-lg mb-2">Working Hours Today</p>
              <p className="text-3xl font-mono font-bold mb-6">{getWorkingHours()}</p>
              <button
                onClick={handlePunchOut}
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg flex items-center space-x-2 mx-auto transition-colors"
              >
                <StopIcon className="h-6 w-6" />
                <span>Punch Out</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handlePunchIn}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg flex items-center space-x-2 mx-auto transition-colors"
            >
              <PlayIcon className="h-6 w-6" />
              <span>Punch In</span>
            </button>
          )}
        </div>
      </div>

      {/* Today's Attendance */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Attendance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Punch In
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Punch Out
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Hours
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {timeEntries.map((entry) => {
                const employee = employees.find(e => e.id === entry.employeeId);
                return (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={employee?.avatar}
                          alt={employee?.name}
                          className="w-8 h-8 rounded-full mr-3"
                        />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {employee?.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {employee?.position}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.punchIn}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.punchOut || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {entry.totalHours}h
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        entry.status === 'present'
                          ? 'bg-green-100 text-green-800'
                          : entry.status === 'late'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Weekly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Hours This Week</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">42.5h</p>
            </div>
            <ClockIcon className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Daily Hours</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">8.5h</p>
            </div>
            <ClockIcon className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overtime This Week</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">2.5h</p>
            </div>
            <ClockIcon className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>
    </div>
  );
}