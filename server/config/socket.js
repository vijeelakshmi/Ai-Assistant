import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { generateResponse } from '../services/aiService.js'; // ✅ named import

export default (io) => {
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication error'));
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      if (!user) {
        return next(new Error('User not found'));
      }
      socket.user = user;
      next();
    } catch (err) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User ${socket.user.username} connected`);

    socket.on('join-chat', (chatId) => {
      socket.join(chatId);
    });

    socket.on('send-message', async (data) => {
      const { chatId, message, feature } = data;

      try {
        const aiResponse = await generateResponse(message, feature); // ✅ call directly
        io.to(chatId).emit('new-message', {
          sender: 'ai',
          content: aiResponse,
          timestamp: new Date(),
        });
      } catch (error) {
        console.error('AI error:', error);
        // Optionally emit an error message to the client
        io.to(chatId).emit('new-message', {
          sender: 'ai',
          content: 'Sorry, I encountered an error. Please try again later.',
          timestamp: new Date(),
        });
      }
    });

    socket.on('typing', ({ chatId, isTyping }) => {
      socket.to(chatId).emit('user-typing', { userId: socket.user.id, isTyping });
    });

    socket.on('disconnect', () => {
      console.log(`User ${socket.user.username} disconnected`);
    });
  });
};