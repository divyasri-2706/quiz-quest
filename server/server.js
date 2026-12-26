import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import apiRoutes from './routes/api.js';
const app = express();
app.use(cors({origin:process.env.CLIENT_URL || 'http://localhost:5173'}));
app.use(express.json());
app.get('/api/health', (_req,res) => res.json({status:'ok',app:'QuizQuest API'}));
app.use('/api',apiRoutes);
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quizquest')
  .then(() => { console.log('MongoDB connected'); app.listen(PORT,() => console.log(`QuizQuest API running on ${PORT}`)); })
  .catch(error => { console.error('MongoDB connection failed:',error.message); process.exit(1); });
