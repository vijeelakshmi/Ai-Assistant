import aiService from '../services/aiService.js';

// @desc    Process a message with AI (no chat storage)
// @route   POST /api/ai/process
export const processMessage = async (req, res, next) => {
  try {
    const { message, feature } = req.body;
    const response = await aiService.generateResponse(message, feature);
    res.json({ response });
  } catch (error) {
    next(error);
  }
};