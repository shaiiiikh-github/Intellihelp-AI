import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { AppProvider } from './AppContext';

// Import all your components
import SignUpPage from './auth/SignUpPage'; // Your filename is correct
import Sidebar from './dashboard/Sidebar';
import Header from './dashboard/Header';
import Dashboard from './dashboard/Dashboard';
import ChatPage from './chatpage/ChatPage';
import UsersPage from './users/UsersPage';
import DocumentsPage from './documents/DocumentsPage';
import SettingsPage from './settings/SettingsPage';

// This is the main layout for your admin area. It is correct.
const AdminLayout = () => {
  const location = useLocation();
  let title = "AI Assistant";

  // Logic to set the header title based on the page
  switch (location.pathname) {
    case '/dashboard': title = 'Admin Dashboard'; break;
    case '/documents': title = 'Documents'; break;
    case '/users': title = 'User Management'; break;
    case '/settings': title = 'Settings'; break;
    default: title = 'AI Assistant';
  }

  // The ChatPage (at "/") has its own header, so we don't show the main one
  const showHeader = location.pathname !== '/';

  return (
    <div style={{ display: 'flex', backgroundColor: '#F5F7FA', width: '100%' }}>
      <Sidebar />
      <main style={{ flexGrow: 1, height: '100vh', display: 'flex', flexDirection: 'column' }}>
        {showHeader && <Header title={title} />}
        <div style={{ flexGrow: 1, overflow: 'auto' }}>
          {/* The Outlet component renders the correct page (Dashboard, Users, etc.) */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};


// This is the final, corrected App component with the proper routing structure.
function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Route 1: Public-facing pages (like signup) */}
          {/* The path is "/signup" (lowercase). This is the URL to visit. */}
          <Route path="/signup" element={<SignUpPage />} />

          {/* Route 2: Main application pages that use the AdminLayout */}
          <Route path="/" element={<AdminLayout />}>
            {/* The default page at "/" */}
            <Route index element={<ChatPage />} />
            
            {/* Other nested pages */}
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;