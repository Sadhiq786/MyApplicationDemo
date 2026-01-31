import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Dashboard/Dashboard';
import Employees from './components/Employees/Employees';
import TimeTracking from './components/TimeTracking/TimeTracking';
import Leaves from './components/Leaves/Leaves';
import Payroll from './components/Payroll/Payroll';
import Tasks from './components/Tasks/Tasks';
import Performance from './components/Performance/Performance';
import Notifications from './components/Notifications/Notifications';
import HikeRequests from './components/HikeRequests/HikeRequests';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'employees':
        return <Employees />;
      case 'timetracking':
        return <TimeTracking />;
      case 'leaves':
        return <Leaves />;
      case 'payroll':
        return <Payroll />;
      case 'tasks':
        return <Tasks />;
      case 'performance':
        return <Performance />;
      case 'notifications':
        return <Notifications />;
      case 'hikes':
        return <HikeRequests />;
      default:
        return <Dashboard />;
    }
  };

  return (
    // <div className="flex h-screen bg-gray-50">
    //   <Sidebar currentView={currentView} onViewChange={setCurrentView} />
    //   <div className="flex-1 flex flex-col overflow-hidden">
    //     <Header />
    //     <main className="flex-1 overflow-y-auto">
    //       {renderView()}
    //     </main>
    //   </div>
    // </div>
    <div>
          <h2>Hello, This is Shaik Sadhiq</h2>
          <p>=============================== ??????</p>
          <p>New Changes Added</p>
          <p>Learning Branch</p>
          <p>New Change</p>
          <h1>hi</h1>
          <h1></h1>
          <h1></h1>
          <h1></h1>
          <h2></h2>

          <p>Hello</p>

          <p>Hi</p>
          <p>Hola</p>
    </div>
  );
}

export default App;