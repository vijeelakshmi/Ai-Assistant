import Chat from '../models/Chat.js';
import User from '../models/User.js';
import FeatureUsage from '../models/FeatureUsage.js';
import aiService from '../services/aiService.js';   // static import

// @desc    Get all chats for a user
// @route   GET /api/chats
export const getUserChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.json(chats);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single chat by ID
// @route   GET /api/chats/:id
export const getChat = async (req, res, next) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.id, userId: req.user._id });
    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }
    res.json(chat);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new chat
// @route   POST /api/chats
export const createChat = async (req, res, next) => {
  try {
    const { title, feature } = req.body;
    const chat = await Chat.create({
      userId: req.user._id,
      title: title || 'New Chat',
      feature: feature || 'chat',
      messages: [],
    });
    res.status(201).json(chat);
  } catch (error) {
    next(error);
  }
};

// @desc    Add a message to a chat (and get AI response)
// @route   POST /api/chats/:id/messages
export const addMessage = async (req, res, next) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.id, userId: req.user._id });
    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    const { content, feature } = req.body;
    // Save user message
    chat.messages.push({ sender: 'user', content, timestamp: new Date() });

    // Increment user chat count
    await User.findByIdAndUpdate(req.user._id, { $inc: { 'stats.chatCount': 1 } });

    // Update feature usage
    await FeatureUsage.findOneAndUpdate(
      { userId: req.user._id, feature: chat.feature },
      { $inc: { count: 1 }, lastUsed: Date.now() },
      { upsert: true }
    );

    // Generate AI response (call AI service)
    const aiResponse = await aiService.generateResponse(content, chat.feature, chat.messages.slice(-5)); // last 5 messages as context

    chat.messages.push({ sender: 'ai', content: aiResponse, timestamp: new Date() });
    await chat.save();

    res.json({ userMessage: content, aiResponse, chat });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a chat
// @route   DELETE /api/chats/:id
export const deleteChat = async (req, res, next) => {
  try {
    const chat = await Chat.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }
    res.json({ message: 'Chat deleted' });
  } catch (error) {
    next(error);
  }
};