import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, guestLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  const handleGuest = () => {
    guestLogin();
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <h1><i className="fas fa-robot"></i> AI Assistant</h1>
      <p>Login to access your personalized AI assistant</p>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <i className="fas fa-envelope"></i>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <i className="fas fa-lock"></i>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}

        <button type="submit" className="login-btn">Login</button>
      </form>

      {/* OAuth buttons removed */}

      <div className="guest-option" onClick={handleGuest}>
        Continue as Guest
      </div>

      <p style={{ marginTop: '20px' }}>
        Don't have an account? <a href="/register" style={{ color: 'white' }}>Register</a>
      </p>
    </div>
  );
};

export default Login;