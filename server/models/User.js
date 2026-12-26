import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },

  password: {
    type: String,
    required: true
  },

  name: {
    type: String,
    required: true,
    trim: true
  },

  avatar: {
    type: String,
    default: '🦊'
  },

  totalScore: {
    type: Number,
    default: 0
  },

  quizzesPlayed: {
    type: Number,
    default: 0
  },

  bestScore: {
    type: Number,
    default: 0
  },

  lastPlayedAt: {
    type: Date
  }

}, { timestamps: true });

userSchema.index(
  { username: 1 },
  { unique: true }
);

export default mongoose.model('User', userSchema);