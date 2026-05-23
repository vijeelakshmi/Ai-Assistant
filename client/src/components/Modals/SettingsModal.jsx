import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

const SettingsModal = ({ show, onClose }) => {
  const { user, updateUser } = useAuth();
  const [settings, setSettings] = useState(user?.settings || {});

  useEffect(() => {
    if (user) {
      setSettings(user.settings);
    }
  }, [user]);

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleChange = (e) => {
    setSettings((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const saveSettings = async () => {
    try {
      const res = await api.put('/user/settings', settings);
      updateUser({ ...user, settings: res.data });
      onClose();
    } catch (err) {
      console.error('Failed to save settings', err);
    }
  };

  if (!show) return null;

  return (
    <div className="modal show" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Assistant Settings</h2>
          <button className="close-modal" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="setting-item">
          <label>Voice Responses</label>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.voiceEnabled}
              onChange={() => handleToggle('voiceEnabled')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <label>Dark Mode</label>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleToggle('darkMode')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <label>Auto-detect Language</label>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.autoDetectLanguage}
              onChange={() => handleToggle('autoDetectLanguage')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>

        <div className="setting-item">
          <label>Assistant Name</label>
          <input
            type="text"
            name="assistantName"
            value={settings.assistantName || ''}
            onChange={handleChange}
            className="login-form"
            style={{ width: '100%', color: '#333', padding: '10px' }}
          />
        </div>

        <div className="setting-item">
          <label>Response Speed</label>
          <select
            name="responseSpeed"
            value={settings.responseSpeed || 'normal'}
            onChange={handleChange}
            className="login-form"
            style={{ width: '100%', color: '#333', padding: '10px' }}
          >
            <option value="fast">Fast</option>
            <option value="normal">Normal</option>
            <option value="slow">Slow (More detailed)</option>
          </select>
        </div>

        <button className="login-btn" style={{ width: '100%', marginTop: '20px' }} onClick={saveSettings}>
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsModal;