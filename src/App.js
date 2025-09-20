import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './AppContext';
import Sidebar from './dashboard/Sidebar';
import Header from './dashboard/Header';
import Dashboard from './dashboard/Dashboard';
import ChatPage from './chatpage/ChatPage';
import UsersPage from './users/UsersPage';
import DocumentsPage from './documents/DocumentsPage';
import SettingsPage from './settings/SettingsPage'; // Assuming you have a placeholder or a full component

const MainContent = () => {
  const location = useLocation();
  let title = "AI Assistant";

  switch (location.pathname) {
    case '/dashboard': title = 'Admin Dashboard'; break;
    case '/documents': title = 'Documents'; break;
    case '/users': title = 'User Management'; break;
    case '/settings': title = 'Settings'; break;
    default: title = 'AI Assistant';
  }

  const showHeader = location.pathname !== '/';

  return (
    <main style={{ flexGrow: 1, height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {showHeader && <Header title={title} />}
      <div style={{ flexGrow: 1, overflow: 'auto' }}>
        <Routes>
          <Route path="/" element={<ChatPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </div>
    </main>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <div style={{ display: 'flex', backgroundColor: '#F5F7FA' }}>
          <Sidebar />
          <MainContent />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;