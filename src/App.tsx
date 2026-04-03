import React, { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <FinanceProvider>
      <div className="app-container" style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', width: '100%' }}>
          <Header onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          <Dashboard />
        </div>
      </div>
    </FinanceProvider>
  );
};

export default App;
