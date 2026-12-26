
import express from 'express';
import bcrypt from 'bcryptjs';

import User from '../models/User.js';
import Question from '../models/Question.js';
import Attempt from '../models/Attempt.js';

const router = express.Router();

const avatars = [
  '🦊', '🐼', '🐯', '🐸',
  '🐨', '🦁', '🐧', '🐙',
  '🦄', '🐻', '🐱', '🐰'
];

const subjects = [
  'C',
  'Python',
  'Java',
  'Web Programming',
  'Fundamentals of Digital Computer',
  'Operating System',
  'Software Engineering',
  'Computer Networks',
  'Data Mining',
  'Software Testing',
  'Cyber Security',
  'IoT',
  'PHP',
  'Android',
  'RDBMS',
  'AI'
];

const levels = [
  'Beginner',
  'Intermediate',
  'Expert'
];


// GET SUBJECTS
router.get('/subjects', (_req, res) => {
  res.json(subjects);
});


// USER SIGN UP
router.post('/users/signup', async (req, res) => {
  try {
    const username = String(
      req.body.username || ''
    ).trim().toLowerCase();

    const password = String(
      req.body.password || ''
    );

    if (!username || !password) {
      return res.status(400).json({
        message: 'Username and password are required.'
      });
    }

    if (username.length < 3) {
      return res.status(400).json({
        message: 'Username must contain at least 3 characters.'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: 'Password must contain at least 6 characters.'
      });
    }

    const existingUser = await User.findOne({
      username
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'Username already exists. Please login.'
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = await User.create({
      username,
      password: hashedPassword,
      name: username,
      avatar: avatars[
        Math.floor(Math.random() * avatars.length)
      ]
    });

    const safeUser = user.toObject();
    delete safeUser.password;

    res.status(201).json({
      message: 'Account created successfully!',
      user: safeUser
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Username already exists.'
      });
    }

    res.status(500).json({
      message: 'Could not create account.',
      error: error.message
    });
  }
});


// USER LOGIN
router.post('/users/login', async (req, res) => {
  try {
    const username = String(
      req.body.username || ''
    ).trim().toLowerCase();

    const password = String(
      req.body.password || ''
    );

    if (!username || !password) {
      return res.status(400).json({
        message: 'Username and password are required.'
      });
    }

    const user = await User.findOne({
      username
    });

    if (!user) {
      return res.status(401).json({
        message: 'Account not found. Please sign up.'
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: 'Incorrect password.'
      });
    }

    const safeUser = user.toObject();
    delete safeUser.password;

    res.json({
      message: 'Login successful!',
      user: safeUser
    });

  } catch (error) {
    res.status(500).json({
      message: 'Could not login.',
      error: error.message
    });
  }
});


// GET QUESTIONS
router.get('/questions', async (req, res) => {
  try {
    const { subject, level } = req.query;

    if (
      !subjects.includes(subject) ||
      !levels.includes(level)
    ) {
      return res.status(400).json({
        message: 'Choose a valid subject and level.'
      });
    }

    const questions = await Question.aggregate([
      {
        $match: {
          subject,
          level
        }
      },
      {
        $sample: {
          size: 20
        }
      },
      {
        $project: {
          question: 1,
          options: 1,
          _id: 1
        }
      }
    ]);

    res.json(questions);

  } catch (error) {
    res.status(500).json({
      message: 'Could not load questions.',
      error: error.message
    });
  }
});


// SUBMIT QUIZ AND SAVE RESULT
router.post('/attempts', async (req, res) => {
  try {
    const {
      userId,
      subject,
      level,
      answers
    } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: 'User not found.'
      });
    }

    if (
      !subjects.includes(subject) ||
      !levels.includes(level)
    ) {
      return res.status(400).json({
        message: 'Invalid subject or level.'
      });
    }

    const submittedAnswers = Array.isArray(answers)
      ? answers
      : [];

    const questionIds = submittedAnswers.map(
      item => item.questionId
    );

    const questions = await Question.find({
      _id: { $in: questionIds },
      subject,
      level
    });

    const answerMap = new Map(
      submittedAnswers.map(item => [
        String(item.questionId),
        item.answer
      ])
    );

    const review = questions.map(question => {
      const selectedAnswer =
        answerMap.get(String(question._id)) ?? null;

      const isCorrect =
        selectedAnswer !== null &&
        selectedAnswer === question.answer;

      return {
        question: question.question,
        selectedAnswer,
        correctAnswer: question.answer,
        explanation: question.explanation || '',
        isCorrect
      };
    });

    const score = review.filter(
      item => item.isCorrect
    ).length;

    const total = review.length;

    const percentage = total
      ? Math.round((score / total) * 100)
      : 0;

    const attempt = await Attempt.create({
      user: user._id,
      subject,
      level,
      score,
      total,
      percentage,
      review
    });

    user.totalScore += score;
    user.quizzesPlayed += 1;

    user.bestScore = Math.max(
      user.bestScore,
      score
    );

    user.lastPlayedAt = new Date();

    await user.save();

    const safeUser = user.toObject();
    delete safeUser.password;

    res.status(201).json({
      attempt,
      score,
      total,
      percentage,
      review,
      user: safeUser
    });

  } catch (error) {
    res.status(500).json({
      message: 'Could not save your score.',
      error: error.message
    });
  }
});


// LEADERBOARD
router.get('/leaderboard', async (_req, res) => {
  try {
    const users = await User.find()
      .sort({
        totalScore: -1,
        bestScore: -1,
        quizzesPlayed: 1
      })
      .limit(50)
      .select(
        'name username avatar totalScore bestScore quizzesPlayed'
      );

    res.json(users);

  } catch (error) {
    res.status(500).json({
      message: 'Could not load leaderboard.',
      error: error.message
    });
  }
});


// USER QUIZ HISTORY
router.get('/users/:id/attempts', async (req, res) => {
  try {
    const attempts = await Attempt.find({
      user: req.params.id
    })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(attempts);

  } catch (error) {
    res.status(500).json({
      message: 'Could not load attempts.',
      error: error.message
    });
  }
});

export default router;
