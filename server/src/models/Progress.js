import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  conceptId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Concept',
    required: [true, 'Concept ID is required'],
  },
  completed: {
    type: Boolean,
    default: true,
  },
  completedAt: {
    type: Date,
    default: Date.now,
  },
});

progressSchema.index({ userId: 1, conceptId: 1 }, { unique: true });

const Progress = mongoose.model('Progress', progressSchema);

export default Progress;
