import User from '../models/User.js';

// @desc    Update user settings
// @route   PUT /api/user/settings
const updateSettings = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.settings = { ...user.settings, ...req.body };
    await user.save();

    res.json(user.settings);
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile (username, avatar)
// @route   PUT /api/user/profile
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.username = req.body.username || user.username;
    user.avatar = req.body.avatar || user.avatar;
    await user.save();

    res.json({ username: user.username, avatar: user.avatar });
  } catch (error) {
    next(error);
  }
};

export { updateSettings, updateProfile };