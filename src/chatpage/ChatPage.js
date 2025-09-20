import React from 'react';
import './chatpage.css';
import ChatWindow from '../components/ChatWindow';
import { FiSearch } from 'react-icons/fi';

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

      {/* The content area now only contains the main chat panel */}
      <div className="chat-content-area">
        <div className="chat-main-panel">
          <ChatWindow />
        </div>
      </div>
    </div>
  );
};

export default ChatPage;