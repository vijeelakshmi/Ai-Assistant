import React, { useState } from 'react';
import useVoice from '../../hooks/useVoice';

const InputArea = ({ onSendMessage, onTyping }) => {
  const [input, setInput] = useState('');
  const { isListening, startListening, stopListening } = useVoice((transcript) => {
    setInput(transcript);
    // Optionally auto-send
    // onSendMessage(transcript);
  });

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
    onTyping(true);
  };

  const handleBlur = () => {
    onTyping(false);
  };

  const handleVoiceClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="input-area">
      <input
        type="text"
        placeholder="Type your message here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        onBlur={handleBlur}
      />
      <button className={`voice-btn ${isListening ? 'listening' : ''}`} onClick={handleVoiceClick}>
        <i className={`fas fa-microphone${isListening ? '-slash' : ''}`}></i>
      </button>
      <button onClick={handleSend}>
        <i className="fas fa-paper-plane"></i>
      </button>
    </div>
  );
};

export default InputArea;