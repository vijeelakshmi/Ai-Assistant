import mongoose from 'mongoose';

const featureUsageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    feature: { type: String, required: true },
    count: { type: Number, default: 0 },
    lastUsed: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

featureUsageSchema.index({ userId: 1, feature: 1 }, { unique: true });

export default mongoose.model('FeatureUsage', featureUsageSchema);