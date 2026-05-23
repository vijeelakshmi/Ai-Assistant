import React from 'react';

const HelpModal = ({ show, onClose }) => {
  if (!show) return null;

  return (
    <div className="modal show" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Help & FAQ</h2>
          <button className="close-modal" onClick={onClose}>
            &times;
          </button>
        </div>

        <div style={{ color: '#333' }}>
          <h3>Getting Started</h3>
          <p>This AI assistant can help you with various tasks:</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>
              <strong>Chat</strong>: General conversation and information
            </li>
            <li>
              <strong>Document Analysis</strong>: Upload or paste text for analysis
            </li>
            <li>
              <strong>Code Assistant</strong>: Get help with programming questions
            </li>
            <li>
              <strong>Translation</strong>: Translate text between languages
            </li>
            <li>
              <strong>Text Summarizer</strong>: Summarize long documents
            </li>
          </ul>

          <h3 style={{ marginTop: '20px' }}>Voice Commands</h3>
          <p>Click the microphone button to use voice input. You can say things like:</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>"What's the weather like today?"</li>
            <li>"Tell me a joke"</li>
            <li>"Set a reminder for tomorrow at 3 PM"</li>
            <li>"Translate hello to Spanish"</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;