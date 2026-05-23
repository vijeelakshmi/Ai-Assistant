import React from 'react';

const Message = ({ message }) => {
  const isUser = message.sender === 'user';
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className={`message ${isUser ? 'user-message' : 'ai-message'}`}>
      {message.content}
      <div className="message-time">{time}</div>
    </div>
  );
};

export default Message;