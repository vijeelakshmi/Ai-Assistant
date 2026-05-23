import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import UserProfile from '../components/Sidebar/UserProfile';
import FeaturesMenu from '../components/Sidebar/FeaturesMenu';
import ChatHistory from '../components/Sidebar/ChatHistory';
import LogoutButton from '../components/Sidebar/LogoutButton';
import ChatArea from '../components/Chat/ChatArea';
import InputArea from '../components/Chat/InputArea';
import QuickActions from '../components/QuickActions';
import SettingsModal from '../components/Modals/SettingsModal';
import HelpModal from '../components/Modals/HelpModal';
import api from '../services/api';

const ChatPage = () => {
  const { user, refreshUser } = useAuth();
  const { socket } = useSocket();
  const [activeFeature, setActiveFeature] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all chats
  const fetchChats = async () => {
    try {
      const res = await api.get('/chats');
      setChats(res.data);
      if (res.data.length > 0 && !currentChatId) {
        const lastChat = res.data[0];
        setCurrentChatId(lastChat._id);
        setMessages(lastChat.messages || []);
        setActiveFeature(lastChat.feature || 'chat');
      } else if (res.data.length === 0) {
        const newChat = await api.post('/chats', { title: 'New Chat', feature: 'chat' });
        setChats([newChat.data]);
        setCurrentChatId(newChat.data._id);
        setMessages([]);
      }
    } catch (err) {
      console.error('Failed to fetch chats', err);
    } finally {
      setLoading(false);
    }
  };

  // Load a specific chat's messages (called when clicking a chat in history)
  const loadChatMessages = async (chatId) => {
    if (!chatId) return;
    try {
      const res = await api.get(`/chats/${chatId}`);
      setMessages(res.data.messages || []);
      setActiveFeature(res.data.feature || 'chat');
      setCurrentChatId(chatId);
    } catch (err) {
      console.error('Failed to load chat messages', err);
    }
  };

  // Create new chat
  const createNewChat = async () => {
    try {
      const res = await api.post('/chats', { title: 'New Chat', feature: 'chat' });
      const chatsRes = await api.get('/chats');
      setChats(chatsRes.data);
      setCurrentChatId(res.data._id);
      setMessages([]);
      setActiveFeature('chat');
    } catch (err) {
      console.error('Failed to create new chat', err);
    }
  };

  // Save message to backend
  const saveMessage = async (chatId, sender, content) => {
    try {
      await api.post(`/chats/${chatId}/messages`, { sender, content });
      if (sender === 'user') await refreshUser();
    } catch (err) {
      console.error('Failed to save message', err);
    }
  };

  // Send message (optimistic UI + socket)
  const sendMessage = (text) => {
    if (!text.trim() || !socket || !currentChatId) return;

    const userMessage = {
      sender: 'user',
      content: text,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    saveMessage(currentChatId, 'user', text);
    socket.emit('send-message', {
      chatId: currentChatId,
      message: text,
      feature: activeFeature,
    });
  };

  // Socket listener for AI responses
  useEffect(() => {
    if (!socket) return;
    const handleNewMessage = (message) => {
      setMessages(prev => [...prev, message]);
      if (message.sender === 'ai') {
        saveMessage(currentChatId, 'ai', message.content);
      }
    };
    socket.on('new-message', handleNewMessage);
    return () => socket.off('new-message', handleNewMessage);
  }, [socket, currentChatId]);

  // Initial fetch
  useEffect(() => {
    if (user) fetchChats();
  }, [user]);

  // Join chat room when currentChatId changes
  useEffect(() => {
    if (socket && currentChatId) {
      socket.emit('join-chat', currentChatId);
    }
  }, [socket, currentChatId]);

  const handleTyping = (isTyping) => {
    if (socket && currentChatId) {
      socket.emit('typing', { chatId: currentChatId, isTyping });
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="chat-container">
      <div className="sidebar">
        <UserProfile user={user} />
        <FeaturesMenu activeFeature={activeFeature} setActiveFeature={setActiveFeature} />
        <ChatHistory
          chats={chats}
          currentChatId={currentChatId}
          onSelectChat={loadChatMessages}
          onNewChat={createNewChat}
        />
        <LogoutButton />
      </div>
      <div className="main-content">
        <div className="header">
          <div className="header-left">
            <h1><i className="fas fa-robot"></i> AI Chat Assistant</h1>
          </div>
          <div className="header-right">
            <div className="status"><div className="status-dot"></div><span>Online</span></div>
          </div>
        </div>
        <ChatArea messages={messages} isTyping={isTyping} />
        <QuickActions setInput={sendMessage} />
        <InputArea onSendMessage={sendMessage} onTyping={handleTyping} />
      </div>
      <SettingsModal show={showSettings} onClose={() => setShowSettings(false)} />
      <HelpModal show={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  );
};

export default ChatPage;