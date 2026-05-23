import React from 'react';

const UserProfile = ({ user }) => {
  if (!user) return null;

  // Get first letter of user's name (or username as fallback)
  const name = user.name || user.username || 'User';
  const firstLetter = name.charAt(0).toUpperCase();

  return (
    <div className="user-profile">
      <div className="avatar">{firstLetter}</div>
      <div className="user-name">{name}</div>
      <div className="user-email">{user.email}</div>
      <div className="user-stats">
        <div className="stat-item">
          <span className="stat-value">{user.stats?.chatCount || 0}</span>
          <span className="stat-label">Chats</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{user.stats?.level || 1}</span>
          <span className="stat-label">Level</span>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;