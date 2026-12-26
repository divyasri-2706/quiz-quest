import mongoose from 'mongoose';
const questionSchema = new mongoose.Schema({
  subject: { type: String, required: true, index: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], required: true, index: true },
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  answer: { type: String, required: true },
  explanation: { type: String, default: '' }
}, { timestamps: true });
questionSchema.index({ subject: 1, level: 1 });
export default mongoose.model('Question', questionSchema);
