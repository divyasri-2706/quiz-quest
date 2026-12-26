
import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  selectedAnswer: {
    type: String,
    default: null
  },
  correctAnswer: {
    type: String,
    required: true
  },
  explanation: {
    type: String,
    default: ''
  },
  isCorrect: {
    type: Boolean,
    required: true
  }
}, { _id: false });

const attemptSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  level: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  percentage: {
    type: Number,
    required: true
  },
  review: {
    type: [reviewSchema],
    default: []
  }
}, { timestamps: true });

export default mongoose.model('Attempt', attemptSchema);
