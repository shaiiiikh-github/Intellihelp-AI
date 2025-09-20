import React, { useState, useEffect, useRef } from 'react';
import Message from './Message';
import ChatInput from './ChatInput';
import { getAiResponse } from '../api/mockApi';
import './ChatWindow.css';

const ChatWindow = () => {
  const [messages, setMessages] = useState([
    { text: 'Hello! I am your Enterprise Companion. How can I assist you today?', sender: 'ai' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (userInput) => {
    const userMessage = { text: userInput, sender: 'user' };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setIsLoading(true);

    const aiResponse = await getAiResponse(userInput);
    const aiMessage = { text: aiResponse.text, sender: 'ai' };

    setMessages(prevMessages => [...prevMessages, aiMessage]);
    setIsLoading(false);
  };

  return (
    <div className="chat-window">
      <div className="message-list">
        {messages.map((msg, index) => (
          <Message key={index} message={msg} />
        ))}
        {isLoading && <div className="typing-indicator">AI is typing...</div>}
        <div ref={messagesEndRef} />
      </div>
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatWindow;