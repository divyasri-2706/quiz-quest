# QuizQuest — MERN Stack starter

A React + Vite frontend with an Express + MongoDB backend. It includes the login flow, welcome/avatar screen, 16 subject cards, three difficulty levels, quiz flow, score saving, attempt history, and a mountain-style leaderboard.

## Project structure

```text
QuizQuest-MERN/
  client/                 React + Vite frontend
  server/                 Express API + Mongoose models
    data/questions.js     Starter question bank
    models/               User, Question, Attempt
    routes/api.js         API endpoints
```

## Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## 1. Start MongoDB

For a local MongoDB installation, start the MongoDB service. The default connection is:

`mongodb://127.0.0.1:27017/quizquest`

## 2. Start the backend

Open a terminal:

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and update `MONGO_URI` if needed.

```bash
npm run seed
npm run dev
```

The API runs at `http://localhost:5000`.

## 3. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## MongoDB collections
- `users`: name, department, avatar, totalScore, bestScore, quizzesPlayed
- `questions`: subject, level, question, options, answer, explanation
- `attempts`: user, subject, level, score, total, percentage, timestamp

## Important: question bank status

The starter seed contains **48 example questions** (one Beginner, one Intermediate, and one Expert question for each of the 16 subjects). The app requests up to 20 questions for a selected subject and level and uses however many are currently available. To meet the final project requirement of 20 questions **for each subject at each difficulty level**, add the remaining questions to `server/data/questions.js` using the same object format, then run `npm run seed` again. That final bank will contain 16 × 3 × 20 = 960 questions.

Example question format:

```js
{
  subject: 'Python',
  level: 'Beginner',
  question: 'Which keyword defines a function?',
  options: ['func', 'def', 'function', 'method'],
  answer: 'def',
  explanation: 'Python uses def to define a function.'
}
```

## API endpoints
- `GET /api/health`
- `GET /api/subjects`
- `POST /api/users/login` — `{ name, department }`
- `GET /api/questions?subject=Python&level=Beginner`
- `POST /api/attempts` — saves and calculates an attempt
- `GET /api/leaderboard`
- `GET /api/users/:id/attempts`

## Notes
- Login is a simple name + department profile lookup for the prototype; it is not password-based authentication.
- Scores are cumulative points, and the leaderboard sorts users by total score, then best score.
- Never put the MongoDB connection string in frontend code. Keep it in `server/.env`.
