import React from 'react';

const QuickActions = ({ setInput }) => {
  const actions = [
    { id: 'weather', icon: 'fa-cloud-sun', label: 'Weather', prompt: "What's the weather like today?" },
    { id: 'news', icon: 'fa-newspaper', label: 'News', prompt: "What are the latest news headlines?" },
    { id: 'joke', icon: 'fa-laugh', label: 'Tell a Joke', prompt: "Tell me a joke" },
    { id: 'reminder', icon: 'fa-bell', label: 'Set Reminder', prompt: "Set a reminder for tomorrow at 3 PM" },
  ];

  const handleClick = (prompt) => {
    setInput(prompt); // This will trigger send in parent
  };

  return (
    <div className="quick-actions">
      {actions.map((action) => (
        <div key={action.id} className="action-btn" onClick={() => handleClick(action.prompt)}>
          <i className={`fas ${action.icon}`}></i> {action.label}
        </div>
      ))}
      <div className="action-btn" onClick={() => window.location.reload()}>
        <i className="fas fa-trash"></i> Clear Chat
      </div>
    </div>
  );
};

export default QuickActions;