import React from 'react';

const ChatHistory = ({ chats, currentChatId, onSelectChat, onNewChat }) => {
  return (
    <div className="chat-history">
      <div className="category-title">Chat History</div>
      <div className="new-chat-btn" onClick={onNewChat}>
        <i className="fas fa-plus"></i> New Chat
      </div>
      <div className="chat-list">
        {chats.length === 0 && (
          <div style={{ color: '#aaa', padding: '10px' }}>No chats yet</div>
        )}
        {chats.map((chat) => (
          <div
            key={chat._id}
            className={`chat-item ${currentChatId === chat._id ? 'active' : ''}`}
            onClick={() => onSelectChat(chat._id)}
          >
            <i className="fas fa-comment"></i>
            <span>{chat.title || 'New Chat'}</span>
            <small>{new Date(chat.updatedAt).toLocaleDateString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatHistory;