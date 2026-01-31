import React from 'react';
import { BellIcon, CalendarIcon, ClipboardDocumentListIcon, CurrencyDollarIcon, UserPlusIcon, ChartBarIcon } from '@heroicons/react/24/outline';
import { notifications } from '../../data/mockData';

export default function Notifications() {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'leave':
        return <CalendarIcon className="h-5 w-5" />;
      case 'task':
        return <ClipboardDocumentListIcon className="h-5 w-5" />;
      case 'payroll':
        return <CurrencyDollarIcon className="h-5 w-5" />;
      case 'onboarding':
        return <UserPlusIcon className="h-5 w-5" />;
      case 'performance':
        return <ChartBarIcon className="h-5 w-5" />;
      default:
        return <BellIcon className="h-5 w-5" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'leave':
        return 'text-blue-600 bg-blue-50';
      case 'task':
        return 'text-orange-600 bg-orange-50';
      case 'payroll':
        return 'text-green-600 bg-green-50';
      case 'onboarding':
        return 'text-purple-600 bg-purple-50';
      case 'performance':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Notifications</h2>
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          Mark all as read
        </button>
      </div>

      {/* Notification Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Notifications</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{notifications.length}</p>
            </div>
            <BellIcon className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Unread</p>
              <p className="text-2xl font-bold text-red-600 mt-2">
                {notifications.filter(n => !n.read).length}
              </p>
            </div>
            <BellIcon className="h-8 w-8 text-red-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Today</p>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {notifications.filter(n => {
                  const notificationDate = new Date(n.timestamp).toDateString();
                  const today = new Date().toDateString();
                  return notificationDate === today;
                }).length}
              </p>
            </div>
            <BellIcon className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Notifications</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-6 hover:bg-gray-50 transition-colors ${
                !notification.read ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-2 rounded-full ${getNotificationColor(notification.type)}`}>
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-gray-900">
                      {notification.title}
                    </h4>
                    {!notification.read && (
                      <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(notification.timestamp).toLocaleString()}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View
                  </button>
                  {!notification.read && (
                    <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                      Mark Read
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Notification Settings</h3>
          <p className="text-blue-100 mb-4">Customize your notification preferences</p>
          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
            Manage Settings
          </button>
        </div>
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Email Notifications</h3>
          <p className="text-green-100 mb-4">Configure email alert preferences</p>
          <button className="bg-white text-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition-colors">
            Configure Email
          </button>
        </div>
      </div>
    </div>
  );
}