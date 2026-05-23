import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    // Basic info
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: function() {
        // Password is required only for local providers, not OAuth
        return this.provider === 'local';
      },
    },
    
    // Profile
    profileImage: {
      type: String,
      default: '',
    },
    
    // OAuth fields
    provider: {
      type: String,
      enum: ['local', 'google', 'github'],
      default: 'local',
    },
    providerId: {
      type: String,
      default: '',
    },
    
    // User settings
    settings: {
      voiceEnabled: { type: Boolean, default: true },
      darkMode: { type: Boolean, default: false },
      autoDetectLanguage: { type: Boolean, default: true },
      assistantName: { type: String, default: 'AI Assistant' },
      responseSpeed: { type: String, enum: ['fast', 'normal', 'slow'], default: 'normal' },
    },
    
    // Stats (the missing field!)
    stats: {
      chatCount: { type: Number, default: 0 },
      level: { type: Number, default: 1 },
      lastActive: { type: Date, default: Date.now },
    },
    
    // Optional extra fields (from your earlier authController)
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    company: { type: String, default: '' },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

// Ensure stats is always present even for old documents
userSchema.pre('save', function() {
  if (!this.stats) {
    this.stats = { chatCount: 0, level: 1, lastActive: new Date() };
  }
  
});

// Remove password when converting to JSON (for security)
userSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  },
});

const User = mongoose.model('User', userSchema);
export default User;