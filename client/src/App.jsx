
import { useMemo, useState } from 'react';
import axios from 'axios';
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Brain, CheckCircle2,
  ChevronRight, Crown, Flag, Home, LogOut, Medal, Sparkles,
  Star, Trophy, Zap, XCircle
} from 'lucide-react';
import mascot from './assets/quizquest-mascot.png';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const subjects = [
  ['C','</>','blue'],['Python','🐍','yellow'],['Java','☕','orange'],['Web Programming','🌐','pink'],
  ['Fundamentals of Digital Computer','💻','blue'],['Operating System','⚙️','purple'],['Software Engineering','🧩','pink'],['Computer Networks','🌐','cyan'],
  ['Data Mining','📊','yellow'],['Software Testing','🧪','green'],['Cyber Security','🛡️','purple'],['IoT','📡','cyan'],
  ['PHP','🐘','blue'],['Android','🤖','green'],['RDBMS','🗄️','purple'],['AI','🧠','pink']
];

const levels = [
  {name:'Beginner',sub:'Start with the basics',tag:'01',color:'mint',icon:'🌱'},
  {name:'Intermediate',sub:'Build your confidence',tag:'02',color:'sky',icon:'🚀'},
  {name:'Expert',sub:'Take on the challenge',tag:'03',color:'violet',icon:'🏆'}
];

function App() {
  const [screen,setScreen] = useState('login');

  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');
  const [confirmPassword,setConfirmPassword] = useState('');

  const [user,setUser] = useState(null);
  const [subject,setSubject] = useState('');
  const [level,setLevel] = useState('');
  const [questions,setQuestions] = useState([]);
  const [index,setIndex] = useState(0);
  const [answers,setAnswers] = useState([]);
  const [result,setResult] = useState(null);
  const [leaderboard,setLeaderboard] = useState([]);
  const [history,setHistory] = useState([]);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');

  const current = questions[index];

  const answered = answers.find(
    a => a.questionId === current?._id
  );

  const progress = questions.length
    ? ((index + (answered ? 1 : 0)) / questions.length) * 100
    : 0;

  const rank = useMemo(
    () => leaderboard.findIndex(p => p._id === user?._id) + 1,
    [leaderboard,user]
  );

  // SIGN UP
  async function signup(e) {
    e.preventDefault();

    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setBusy(true);

    try {
      const {data} = await axios.post(`${API}/users/signup`, {
        username,
        password
      });

      setUser(data.user);
      setPassword('');
      setConfirmPassword('');
      setScreen('welcome');

    } catch(err) {
      setError(
        err.response?.data?.message ||
        'Could not create your account.'
      );
    } finally {
      setBusy(false);
    }
  }

  // LOGIN
  async function login(e) {
    e.preventDefault();

    setBusy(true);
    setError('');

    try {
      const {data} = await axios.post(`${API}/users/login`, {
        username,
        password
      });

      setUser(data.user);
      setPassword('');
      setScreen('welcome');

    } catch(err) {
      setError(
        err.response?.data?.message ||
        'Cannot connect to the server. Start the backend and MongoDB.'
      );
    } finally {
      setBusy(false);
    }
  }

  // LOAD LEADERBOARD
  async function loadLeaderboard() {
    try {
      const {data} = await axios.get(`${API}/leaderboard`);
      setLeaderboard(data);
    } catch {
      setLeaderboard([]);
    }
  }

  async function openLeaderboard() {
    await loadLeaderboard();
    setScreen('leaderboard');
  }

  // CHOOSE LEVEL AND LOAD QUESTIONS
  async function chooseLevel(selected) {
    setLevel(selected);
    setBusy(true);
    setError('');

    try {
      const {data} = await axios.get(`${API}/questions`, {
        params: {subject, level: selected}
      });

      if (!data.length) {
        setError(
          `No ${selected} questions are added for ${subject} yet.`
        );
        return;
      }

      setQuestions(data);
      setAnswers([]);
      setIndex(0);
      setResult(null);
      setScreen('quiz');

    } catch(err) {
      setError(
        err.response?.data?.message || 'Could not load questions.'
      );
    } finally {
      setBusy(false);
    }
  }

  // SELECT OR CHANGE ANSWER
  function selectAnswer(value) {
    setAnswers(prev => {
      const existing = prev.findIndex(
        a => a.questionId === current._id
      );

      if (existing !== -1) {
        const updated = [...prev];

        updated[existing] = {
          questionId: current._id,
          answer: value
        };

        return updated;
      }

      return [
        ...prev,
        {
          questionId: current._id,
          answer: value
        }
      ];
    });
  }

  // NEXT QUESTION
  async function nextQuestion() {
    if (index + 1 < questions.length) {
      setIndex(i => i + 1);
    } else {
      await finishQuiz();
    }
  }

  // SUBMIT QUIZ
  async function finishQuiz() {
    setBusy(true);
    setError('');

    try {
      const {data} = await axios.post(`${API}/attempts`, {
        userId: user._id,
        subject,
        level,
        answers
      });

      setResult({
        ...data,
        review: data.review || data.attempt?.review || []
      });

      if (data.user) {
        setUser(data.user);
      }

      setScreen('result');

    } catch(err) {
      setError(
        err.response?.data?.message ||
        'Could not save your score. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  }

  // USER HISTORY
  async function showHistory() {
    try {
      const {data} = await axios.get(
        `${API}/users/${user._id}/attempts`
      );

      setHistory(data);
    } catch {
      setHistory([]);
    }

    setScreen('history');
  }

  function backToSubjects() {
    setError('');
    setScreen('subjects');
  }

  // LOGOUT
  function logout() {
    setUser(null);
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setScreen('login');
    setAnswers([]);
    setQuestions([]);
    setResult(null);
    setError('');
  }

  return (
    <div className="app-shell">

      {/* TOP NAVIGATION */}
      <header className="topbar">

        <button
          className="brand"
          onClick={() => user ? setScreen('welcome') : setScreen('login')}
        >
          <span className="brand-mark">
            <Brain size={22}/>
          </span>

          <span>
            Quiz<span>Quest</span>
            <small>LEARN · PLAY · RISE</small>
          </span>
        </button>

        <div className="top-actions">

          {user && (
            <>
              <button
                className={`nav-link ${screen === 'welcome' ? 'active' : ''}`}
                onClick={() => setScreen('welcome')}
              >
                <Home size={16}/> Home
              </button>

              <button
                className={`nav-link ${screen === 'subjects' || screen === 'levels' || screen === 'quiz' ? 'active' : ''}`}
                onClick={() => setScreen('subjects')}
              >
                <BookOpen size={16}/> Subjects
              </button>

              <button
                className={`nav-link ${screen === 'history' ? 'active' : ''}`}
                onClick={showHistory}
              >
                <Award size={16}/> My Scores
              </button>

              <button
                className={`nav-link ${screen === 'leaderboard' ? 'active' : ''}`}
                onClick={openLeaderboard}
              >
                <Trophy size={16}/> Leaderboard
              </button>

              <div className="user-chip">
                <span>{user.avatar}</span>
                <b>{user.username}</b>
              </div>

              <button
                className="icon-button"
                title="Logout"
                onClick={logout}
              >
                <LogOut size={18}/>
              </button>
            </>
          )}

        </div>
      </header>

      <main>

        {/* LOGIN */}
        {screen === 'login' && (
          <section className="login-layout">

            <div className="login-copy">
              <div className="eyebrow">
                <Sparkles size={15}/> YOUR NEXT LEVEL STARTS HERE
              </div>

              <h1>
                Turn what you<br/>know into <em>glory.</em>
              </h1>

              <p>
                Pick a subject, challenge your knowledge,
                and climb your way to the top.
              </p>

              <div className="mini-stats">
                <span><BookOpen/>16 subjects</span>
                <span><Zap/>3 challenge levels</span>
                <span><Trophy/>Live leaderboard</span>
              </div>

              <img
                className="mascot login-mascot"
                src={mascot}
                alt="QuizQuest robot mascot"
              />
            </div>

            <form className="login-card" onSubmit={login}>
              <div className="card-kicker">WELCOME BACK</div>

              <h2>Let's get started!</h2>

              <p>Login to continue your quest.</p>

              <label>Username</label>

              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                required
              />

              <label>Password</label>

              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />

              {error && <div className="error">{error}</div>}

              <button
                className="primary-button full"
                disabled={busy}
              >
                {busy ? 'Logging in...' : 'Login to QuizQuest'}
                <ArrowRight size={18}/>
              </button>

              <div className="auth-switch">
                New to QuizQuest?

                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setScreen('signup');
                  }}
                >
                  Create an account
                </button>
              </div>

              <small className="privacy-note">
                Your scores will be saved to the QuizQuest leaderboard.
              </small>
            </form>

          </section>
        )}

        {/* SIGN UP */}
        {screen === 'signup' && (
          <section className="login-layout">

            <div className="login-copy">
              <div className="eyebrow">
                <Sparkles size={15}/> START YOUR JOURNEY
              </div>

              <h1>
                Create your<br/>own <em>quest.</em>
              </h1>

              <p>
                Join QuizQuest, explore subjects,
                and show what you know.
              </p>

              <div className="mini-stats">
                <span><BookOpen/>16 subjects</span>
                <span><Zap/>3 challenge levels</span>
                <span><Trophy/>Live leaderboard</span>
              </div>

              <img
                className="mascot login-mascot"
                src={mascot}
                alt="QuizQuest robot mascot"
              />
            </div>

            <form className="login-card" onSubmit={signup}>
              <div className="card-kicker">JOIN QUIZQUEST</div>

              <h2>Create your account!</h2>

              <p>Set up your account and begin your journey.</p>

              <label>Username</label>

              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Choose a username"
                autoComplete="username"
                minLength={3}
                required
              />

              <label>Password</label>

              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Create a password"
                autoComplete="new-password"
                minLength={6}
                required
              />

              <label>Confirm Password</label>

              <input
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                minLength={6}
                required
              />

              {error && <div className="error">{error}</div>}

              <button
                className="primary-button full"
                disabled={busy}
              >
                {busy ? 'Creating account...' : 'Create Account'}
                <ArrowRight size={18}/>
              </button>

              <div className="auth-switch">
                Already have an account?

                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setScreen('login');
                  }}
                >
                  Login
                </button>
              </div>

            </form>

          </section>
        )}

        {/* WELCOME */}
        {screen === 'welcome' && (
          <section className="welcome-panel">

            <div className="welcome-text">
              <div className="eyebrow">
                <Sparkles size={15}/> READY WHEN YOU ARE
              </div>

              <h1>
                Hey, {user?.username}!
                <br/><em>Your quest awaits.</em>
              </h1>

              <p>
                Every question is a new chance to level up.
                Choose your path and make it count.
              </p>

              <button
                className="primary-button"
                onClick={() => setScreen('subjects')}
              >
                Attempt Quiz <ArrowRight size={18}/>
              </button>

              <button
                className="text-button"
                onClick={openLeaderboard}
              >
                <Trophy size={16}/> View leaderboard
              </button>
            </div>

            <div className="avatar-stage">
              <div className="orbit orbit-one"/>
              <div className="orbit orbit-two"/>

              <div className="avatar-big">
                {user?.avatar || '🦊'}
              </div>

              <div className="floating-tag tag-top">
                <Star size={15} fill="currentColor"/> Quest starter
              </div>

              <div className="floating-tag tag-bottom">
                QuizQuest Member
              </div>

              <img
                src={mascot}
                className="welcome-mascot"
                alt="QuizQuest mascot"
              />
            </div>

          </section>
        )}

        {/* SUBJECTS */}
        {screen === 'subjects' && (
          <section className="page-section">

            <div className="section-heading">
              <div>
                <div className="eyebrow">CHOOSE YOUR CHALLENGE</div>
                <h1>Pick your <em>subject.</em></h1>
                <p>16 subjects. Countless chances to shine.</p>
              </div>

              <div className="subject-count">
                16 <span>SUBJECTS</span>
              </div>
            </div>

            <div className="subject-grid">
              {subjects.map(([s,icon,color],i) => (
                <button
                  className="subject-card"
                  key={s}
                  onClick={() => {
                    setSubject(s);
                    setScreen('levels');
                    setError('');
                  }}
                >
                  <span className={`subject-icon ${color}`}>
                    {icon}
                  </span>

                  <span className="subject-name">{s}</span>

                  <span className="subject-index">
                    {String(i+1).padStart(2,'0')}
                  </span>

                  <ChevronRight className="subject-arrow" size={17}/>
                </button>
              ))}
            </div>

          </section>
        )}

        {/* LEVELS */}
        {screen === 'levels' && (
          <section className="page-section narrow">

            <button className="back-button" onClick={backToSubjects}>
              <ArrowLeft size={16}/> All subjects
            </button>

            <div className="center-heading">
              <div className="subject-icon large purple">
                {subjects.find(s => s[0] === subject)?.[1]}
              </div>

              <div className="eyebrow">YOUR CHALLENGE, YOUR PACE</div>

              <h1>{subject}</h1>

              <p>Choose a level and start your quest.</p>
            </div>

            <div className="level-grid">
              {levels.map(l => (
                <button
                  key={l.name}
                  className={`level-card ${l.color}`}
                  onClick={() => chooseLevel(l.name)}
                  disabled={busy}
                >
                  <span className="level-number">
                    LEVEL {l.tag}
                  </span>

                  <span className="level-emoji">{l.icon}</span>

                  <h3>{l.name}</h3>

                  <p>{l.sub}</p>

                  <span className="level-cta">
                    {busy ? 'Loading' : 'Start level'}
                    <ArrowRight size={16}/>
                  </span>
                </button>
              ))}
            </div>

            {error && <div className="error center-error">{error}</div>}

          </section>
        )}

        {/* QUIZ */}
        {screen === 'quiz' && current && (
          <section className="quiz-layout">

            <div className="quiz-topline">
              <button className="back-button" onClick={backToSubjects}>
                <ArrowLeft size={16}/> Exit quiz
              </button>

              <span className="pill-label">
                {subject} · {level}
              </span>
            </div>

            <div className="quiz-card">

              <div className="quiz-progress-row">
                <span>YOUR PROGRESS</span>

                <b>
                  Question {index+1} <i>/ {questions.length}</i>
                </b>
              </div>

              <div className="progress-track">
                <span style={{width:`${progress}%`}}/>
              </div>

              <div className="question-area">

                <div className="question-number">
                  QUESTION {String(index+1).padStart(2,'0')}
                </div>

                <h2>{current.question}</h2>

                <div className="answer-list">
                  {current.options.map((option,i) => (
                    <button
                      key={option}
                      onClick={() => selectAnswer(option)}
                      className={`answer-option ${
                        answered?.answer === option ? 'selected' : ''
                      }`}
                    >
                      <span>{String.fromCharCode(65+i)}</span>

                      {option}

                      {answered?.answer === option && (
                        <CheckCircle2 size={19}/>
                      )}
                    </button>
                  ))}
                </div>

              </div>

              <div className="quiz-footer">
                <span>
                  <Zap size={16}/> Trust your knowledge. You've got this!
                </span>

                <button
                  className="primary-button"
                  disabled={!answered || busy}
                  onClick={nextQuestion}
                >
                  {busy
                    ? 'Saving...'
                    : index === questions.length-1
                      ? 'Finish quest'
                      : 'Next question'
                  }

                  <ArrowRight size={17}/>
                </button>
              </div>

              {error && <div className="error">{error}</div>}

            </div>
          </section>
        )}

        {/* RESULT */}
        {screen === 'result' && result && (
          <section className="result-panel">

            <div className="result-confetti">✦　✧　✦　✧　✦</div>

            <div className="result-medal">
              <Trophy size={46}/>
            </div>

            <div className="eyebrow">QUEST COMPLETED</div>

            <h1>
              {result.percentage >= 80
                ? 'Brilliant work!'
                : result.percentage >= 50
                  ? 'Great effort!'
                  : 'Keep growing!'
              }
            </h1>

            <p>
              You completed the {subject} · {level} quest.
            </p>

            <div className="score-box">
              <strong>
                {result.score}
                <small>/{result.total}</small>
              </strong>

              <span>YOUR SCORE</span>
            </div>

            <div className="result-stats">
              <div>
                <b>{result.percentage}%</b>
                <span>Accuracy</span>
              </div>

              <div>
                <b>{result.review.filter(q => q.isCorrect).length}</b>
                <span>Correct</span>
              </div>

              <div>
                <b>{result.review.filter(q => !q.isCorrect).length}</b>
                <span>Incorrect</span>
              </div>
            </div>

            <div className="result-actions">
              <button
                className="primary-button"
                onClick={backToSubjects}
              >
                Explore subjects <ArrowRight size={17}/>
              </button>

              <button
                className="secondary-button"
                onClick={openLeaderboard}
              >
                <Trophy size={17}/> View leaderboard
              </button>
            </div>

            {/* QUESTION REVIEW */}
            <div className="review-section">

              <div className="review-heading">
                <div className="eyebrow">LEARN FROM YOUR ATTEMPT</div>

                <h2>Questions <em>Review</em></h2>

                <p>
                  Check your answers and understand the correct concepts.
                </p>
              </div>

              {result.review.length > 0 ? (
                <div className="review-list">

                  {result.review.map((q,i) => (
                    <div
                      className={`review-card ${
                        q.isCorrect ? 'review-correct' : 'review-wrong'
                      }`}
                      key={i}
                    >
                      <div className="review-card-top">
                        <span>
                          QUESTION {String(i+1).padStart(2,'0')}
                        </span>

                        {q.isCorrect ? (
                          <span className="review-status correct-status">
                            <CheckCircle2 size={16}/> Correct
                          </span>
                        ) : (
                          <span className="review-status wrong-status">
                            <XCircle size={16}/> Incorrect
                          </span>
                        )}
                      </div>

                      <h3>{q.question}</h3>

                      <div className="review-answer">
                        <span>Your answer</span>
                        <b>{q.selectedAnswer || 'Not answered'}</b>
                      </div>

                      {!q.isCorrect && (
                        <div className="review-answer correct-answer">
                          <span>Correct answer</span>
                          <b>{q.correctAnswer}</b>
                        </div>
                      )}

                      {q.explanation && (
                        <div className="review-explanation">
                          <b><BookOpen size={15}/> Explanation</b>
                          <p>{q.explanation}</p>
                        </div>
                      )}

                    </div>
                  ))}

                </div>
              ) : (
                <div className="empty-state">
                  Question review is not available for this attempt.
                </div>
              )}

            </div>
          </section>
        )}

        
{/* LEADERBOARD */}
{screen === 'leaderboard' && (
  <section className="page-section">

    <div className="section-heading">
      <div>
        <div className="eyebrow">THE QUEST FOR THE TOP</div>
        <h1>Reach the <em>summit.</em></h1>
        <p>Keep learning. Keep climbing. Become a champion.</p>
      </div>
      <div className="leaderboard-icon">
        <Trophy size={30}/>
      </div>
    </div>

    {leaderboard.length === 0 ? (
      <div className="empty-state">
        No scores yet. Be the first to start the climb!
      </div>
    ) : (
      <div className="mountain-board">

        <div className="mountain-scene real-mountain">

          {/* Sky */}
          <div className="mountain-sky"/>
          <div className="mountain-sun"/>

          {/* Distant mountain range */}
          <div className="rock-range range-back"/>
          <div className="rock-range range-middle"/>

          {/* Main mountain */}
          <div className="real-peak">
            <div className="snow-cap"/>
            <div className="snow-left"/>
            <div className="snow-right"/>
          </div>

          {/* Mountain shadows and slopes */}
          <div className="rock-slope slope-left"/>
          <div className="rock-slope slope-right"/>
          <div className="rock-foreground"/>

          {/* Climbing trail */}
          <svg className="climb-route"
            viewBox="0 0 600 450"
            preserveAspectRatio="none">
            <path
              d="M 70 405 C 170 360, 90 320, 240 270 S 310 185, 390 155 S 410 85, 465 55"
              fill="none"
              stroke="#f4d49b"
              strokeWidth="6"
              strokeDasharray="9 8"
              strokeLinecap="round"
            />
          </svg>

          {/* Summit */}
          <div className="real-summit">
            <Flag size={25}/>
            <span>CHAMPION</span>
          </div>

          {/* Players */}
          {leaderboard.slice(0,5).map((p,i) => (
            <div
              key={p._id}
              className={`real-climber real-climber-${i+1} ${
                p._id === user?._id ? 'current-climber' : ''
              }`}
            >
              <div className="real-rank">{i+1}</div>
              <div className="real-avatar">
                {p.avatar || '🦊'}
              </div>
              <div className="real-player-label">
                <b>{p.username || p.name}</b>
                <span>{p.totalScore || 0} pts</span>
              </div>
              {p._id === user?._id && (
                <span className="you-tag">YOU</span>
              )}
            </div>
          ))}

          <div className="mountain-caption">
            EVERY POINT TAKES YOU HIGHER
          </div>

        </div>

        {/* Rankings */}
        <div className="rank-list">
          <div className="rank-list-title">
            <Crown size={18}/> PLAYER RANKINGS
          </div>

          {leaderboard.map((p,i) => (
            <div
              className={`rank-row ${
                p._id === user?._id ? 'my-rank' : ''
              }`}
              key={p._id}
            >
              <b className="rank-num">
                {String(i+1).padStart(2,'0')}
              </b>
              <span className="rank-avatar">
                {p.avatar || '🦊'}
              </span>
              <span className="rank-name">
                <b>{p.username || p.name}</b>
              </span>
              <strong>
                {p.totalScore || 0}<small> pts</small>
              </strong>
            </div>
          ))}
        </div>

      </div>
    )}

    {rank > 0 && (
      <p className="your-rank-note">
        ⭐ Your current position: <b>#{rank}</b>
        Keep climbing!
      </p>
    )}

    <button
      className="secondary-button"
      onClick={() => setScreen('welcome')}
    >
      <Home size={16}/> Back home
    </button>

  </section>
)}

        {/* HISTORY */}
        {screen === 'history' && (
          <section className="page-section narrow">

            <button
              className="back-button"
              onClick={() => setScreen('welcome')}
            >
              <ArrowLeft size={16}/> Back home
            </button>

            <div className="section-heading">
              <div>
                <div className="eyebrow">YOUR PROGRESS</div>

                <h1>Quest <em>history.</em></h1>

                <p>Your recent attempts.</p>
              </div>
            </div>

            <div className="history-list">
              {history.length ? history.map(h => (
                <div className="history-row" key={h._id}>

                  <span className="history-dot">
                    <Medal size={18}/>
                  </span>

                  <div>
                    <b>{h.subject}</b>

                    <small>
                      {h.level} · {new Date(h.createdAt).toLocaleDateString()}
                    </small>
                  </div>

                  <strong>{h.score}/{h.total}</strong>

                </div>
              )) : (
                <p>No attempts yet. Start your first quest!</p>
              )}
            </div>

          </section>
        )}

      </main>

      <footer className="site-footer">
        Made for curious minds <span>✦</span> QuizQuest
      </footer>

    </div>
  );
}

export default App;
