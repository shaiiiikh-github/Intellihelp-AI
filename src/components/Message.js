import React from 'react';

const Message = ({ message }) => {
  const messageClass = message.sender === 'user' ? 'user-message' : 'ai-message';

  return (
    <div className={`message-container ${messageClass}`}>
      <div className="message-bubble">{message.text}</div>
    </div>
  );
};

export default Message;