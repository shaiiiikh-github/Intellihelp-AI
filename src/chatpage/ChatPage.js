import React from 'react';
import './chatpage.css';
import ChatWindow from '../components/ChatWindow';
import { FiSearch, FiTool, FiFileText, FiClipboard, FiCheckSquare, FiAlertTriangle, FiUpload, FiBell } from 'react-icons/fi';

const QuickActions = () => (
  <div className="quick-actions-card">
    <h3>Quick Actions</h3>
    <div className="actions-grid">
      <button className="action-button"><FiTool className="icon" /> Troubleshoot</button>
      <button className="action-button"><FiFileText className="icon" /> Fill a Form</button>
      <button className="action-button"><FiClipboard className="icon" /> Summarize</button>
      <button className="action-button"><FiCheckSquare className="icon" /> Check Rules</button>
    </div>
  </div>
);

const Notifications = () => (
  <div className="notifications-card">
    <h3>Notifications</h3>
    <ul className="notification-list">
      <li className="notification-item">
        <FiAlertTriangle className="icon" style={{color: '#D0021B'}}/>
        <p><strong>Compliance audit for Q1 is pending.</strong> Please submit before the deadline.</p>
      </li>
      <li className="notification-item">
        <FiUpload className="icon" />
        <p><strong>New SOP uploaded</strong> for the 'Remote Work Policy'.</p>
      </li>
    </ul>
  </div>
);

const ChatPage = () => {
  return (
    <div className="chat-page">
      <header className="chat-page-header">
        <h1>Hi, there! Here's your AI Assistant</h1>
        <button className="history-btn">View Chat History</button>
      </header>
      
      <div className="main-input-bar">
        <FiSearch className="icon"/>
        <input type="text" placeholder="Ask me anything about company processes..." />
      </div>

      <div className="chat-content-area">
        <div className="chat-main-panel">
          <ChatWindow />
        </div>
        <div className="chat-side-panel">
          <QuickActions />
          <Notifications />
        </div>
      </div>
    </div>
  );
};

export default ChatPage;