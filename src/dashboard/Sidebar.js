import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiMessageSquare, FiGrid, FiFileText, FiUsers, FiSettings } from 'react-icons/fi';
import { useAppContext } from '../AppContext';
import './dashboard.css';

const Sidebar = () => {
  const { companyName, logoUrl } = useAppContext();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        {logoUrl && <img src={logoUrl} alt="Logo" className="sidebar-logo" />}
        <h3>{companyName}</h3>
      </div>
      <ul className="sidebar-nav">
        <li><NavLink to="/"><FiMessageSquare /> AI Assistant</NavLink></li>
        <li><NavLink to="/dashboard"><FiGrid /> Dashboard</NavLink></li>
        <li><NavLink to="/documents"><FiFileText /> Documents</NavLink></li>
        <li><NavLink to="/users"><FiUsers /> Users</NavLink></li>
        <li><NavLink to="/settings"><FiSettings /> Settings</NavLink></li>
      </ul>
    </div>
  );
};

export default Sidebar;