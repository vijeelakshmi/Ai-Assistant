import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <button className="logout-btn" onClick={handleLogout}>
      <i className="fas fa-sign-out-alt"></i>
      <span>Logout</span>
    </button>
  );
};

export default LogoutButton;