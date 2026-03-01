'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AssessmentsPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [difficulty, setDifficulty] = useState('medium');
  const [timeLeft, setTimeLeft] = useState(300);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const questions = {
    easy: [
      {
        id: 1,
        question: 'What is the time complexity of accessing an element in an array?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correct: 0,
        explanation: 'Arrays provide constant-time access using index. No matter the size, accessing any element takes the same time.'
      },
      {
        id: 2,
        question: 'Which of the following is a linear data structure?',
        options: ['Tree', 'Graph', 'Array', 'Heap'],
        correct: 2,
        explanation: 'Array is a linear data structure where elements are arranged in sequential order.'
      }
    ],
    medium: [
      {
        id: 1,
        question: 'Which data structure uses LIFO (Last In First Out) principle?',
        options: ['Queue', 'Stack', 'Tree', 'Graph'],
        correct: 1,
        explanation: 'Stack follows LIFO principle - last element added is first removed, like a stack of plates.'
      },
      {
        id: 2,
        question: 'What is the time complexity of binary search?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correct: 2,
        explanation: 'Binary search divides search space in half each step, giving O(log n) complexity.'
      },
      {
        id: 3,
        question: 'Which sorting algorithm has the worst-case time complexity of O(n²)?',
        options: ['Merge Sort', 'Quick Sort', 'Heap Sort', 'Bubble Sort'],
        correct: 3,
        explanation: 'Bubble Sort has O(n²) in worst case as it repeatedly swaps adjacent elements.'
      }
    ],
    hard: [
      {
        id: 1,
        question: 'Which sorting algorithm has the best average-case time complexity?',
        options: ['Bubble Sort', 'Quick Sort', 'Insertion Sort', 'Selection Sort'],
        correct: 1,
        explanation: 'Quick Sort averages O(n log n) while others average O(n²).'
      },
      {
        id: 2,
        question: 'What is the space complexity of merge sort?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correct: 2,
        explanation: 'Merge Sort requires O(n) auxiliary space for the temporary arrays during merging.'
      }
    ]
  };

  const currentQuestions = questions[difficulty];
  const progress = ((currentQuestion + 1) / currentQuestions.length) * 100;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleAnswer = () => {
    if (selectedAnswer === null) return;

    if (selectedAnswer === currentQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    setSelectedAnswer(null);
    
    if (currentQuestion < currentQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      
      // Adaptive difficulty adjustment
      if (score > 2 && difficulty === 'medium') {
        setDifficulty('hard');
      } else if (score < 1 && difficulty === 'medium') {
        setDifficulty('easy');
      }
    } else {
      setShowResult(true);
    }
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setShowExplanation(false);
    setScore(0);
    setDifficulty('medium');
    setTimeLeft(300);
  };

  if (showResult) {
    return (
      <div className="assessments-page">
        <style jsx>{`
          .result-container {
            min-height: calc(100vh - 200px);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
          }

          .result-card {
            background: white;
            border-radius: 24px;
            padding: 50px;
            text-align: center;
            max-width: 500px;
            width: 100%;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          }

          .result-icon {
            font-size: 4rem;
            margin-bottom: 20px;
          }

          .result-title {
            font-size: 2rem;
            color: #1a1a1a;
            margin-bottom: 30px;
          }

          .score-circle {
            position: relative;
            width: 150px;
            height: 150px;
            margin: 0 auto 20px;
          }

          .score-text {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 1.5rem;
            font-weight: 700;
            color: #4285F4;
          }

          .score-percentage {
            font-size: 1.2rem;
            color: #666;
            margin-bottom: 30px;
          }

          .result-details {
            background: #f8f9fa;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 30px;
          }

          .detail-item {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #eaeaea;
          }

          .detail-item:last-child {
            border-bottom: none;
          }

          .detail-label {
            color: #666;
          }

          .detail-value {
            font-weight: 600;
          }

          .result-actions {
            display: flex;
            gap: 15px;
            margin-bottom: 30px;
          }

          .retry-btn {
            flex: 1;
            padding: 14px;
            background: white;
            color: #4285F4;
            border: 2px solid #4285F4;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
          }

          .retry-btn:hover {
            background: rgba(66, 133, 244, 0.05);
            transform: translateY(-2px);
          }

          .dashboard-btn {
            flex: 1;
            padding: 14px;
            background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
            color: white;
            border: none;
            border-radius: 10px;
            font-weight: 600;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
          }

          .dashboard-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(66, 133, 244, 0.3);
          }

          .feedback-section {
            background: rgba(66, 133, 244, 0.05);
            border-radius: 12px;
            padding: 20px;
          }

          .feedback-section h3 {
            font-size: 1.1rem;
            margin-bottom: 10px;
            color: #1a1a1a;
          }

          .feedback-section p {
            color: #666;
            line-height: 1.6;
          }
        `}</style>

        <div className="result-container">
          <div className="result-card">
            <div className="result-icon">🎉</div>
            <h1 className="result-title">Assessment Complete!</h1>
            <div className="score-circle">
              <svg width="150" height="150">
                <circle cx="75" cy="75" r="70" fill="none" stroke="#eaeaea" strokeWidth="8" />
                <circle 
                  cx="75" cy="75" r="70" 
                  fill="none" 
                  stroke="#4285F4" 
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 70}`}
                  strokeDashoffset={`${2 * Math.PI * 70 * (1 - score / currentQuestions.length)}`}
                  transform="rotate(-90 75 75)"
                />
              </svg>
              <span className="score-text">{score}/{currentQuestions.length}</span>
            </div>
            <p className="score-percentage">{Math.round((score/currentQuestions.length)*100)}%</p>
            
            <div className="result-details">
              <div className="detail-item">
                <span className="detail-label">Difficulty Level:</span>
                <span className="detail-value" style={{ 
                  color: difficulty === 'easy' ? '#34A853' : 
                         difficulty === 'medium' ? '#FBBC05' : '#EA4335' 
                }}>
                  {difficulty.toUpperCase()}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Time Taken:</span>
                <span className="detail-value">{formatTime(300 - timeLeft)}</span>
              </div>
            </div>

            <div className="result-actions">
              <button onClick={resetTest} className="retry-btn">Try Again</button>
              <Link href="/dashboard" className="dashboard-btn">View Dashboard</Link>
            </div>

            <div className="feedback-section">
              <h3>AI Recommendations</h3>
              <p>
                {score >= 4 ? 'Excellent work! You\'re ready for advanced topics.' :
                 score >= 2 ? 'Good effort! Focus on reviewing weak areas.' :
                 'Keep practicing! Start with easier questions.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="assessments-page">
      <style jsx>{`
        .assessments-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }

        .page-header {
          padding: 60px 0 40px;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          border-bottom: 1px solid #eaeaea;
        }

        .container {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .page-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: #1a1a1a;
          margin-bottom: 16px;
        }

        .gradient-text {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .page-subtitle {
          color: #666;
          font-size: 1.1rem;
        }

        .assessment-section {
          padding: 40px 0 80px;
        }

        .assessment-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding: 20px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }

        .difficulty-indicator {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .indicator-label {
          color: #666;
        }

        .indicator-value {
          font-weight: 700;
          padding: 6px 12px;
          background: rgba(0,0,0,0.05);
          border-radius: 20px;
        }

        .timer {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #EA4335;
          font-weight: 600;
        }

        .progress-bar {
          height: 8px;
          background: #eaeaea;
          border-radius: 4px;
          margin-bottom: 30px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          transition: width 0.3s ease;
        }

        .question-card {
          background: white;
          border-radius: 16px;
          padding: 40px;
          margin-bottom: 30px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .question-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .question-number {
          color: #4285F4;
          font-weight: 600;
        }

        .question-topic {
          padding: 4px 12px;
          background: rgba(66, 133, 244, 0.1);
          color: #4285F4;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .question-text {
          font-size: 1.5rem;
          color: #1a1a1a;
          margin-bottom: 30px;
          line-height: 1.4;
        }

        .options-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-bottom: 30px;
        }

        .option-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px 20px;
          background: #f8f9fa;
          border: 2px solid #eaeaea;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .option-item:hover {
          background: white;
          border-color: #4285F4;
        }

        .option-item.selected {
          background: rgba(66, 133, 244, 0.1);
          border-color: #4285F4;
        }

        .option-letter {
          width: 30px;
          height: 30px;
          background: white;
          border: 2px solid #4285F4;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: #4285F4;
        }

        .option-item.selected .option-letter {
          background: #4285F4;
          color: white;
        }

        .option-text {
          font-size: 1.1rem;
          color: #1a1a1a;
        }

        .explanation-box {
          padding: 20px;
          background: #f0f7ff;
          border-radius: 10px;
          margin-bottom: 20px;
          border-left: 4px solid #4285F4;
        }

        .explanation-box p {
          color: #1a1a1a;
          line-height: 1.6;
        }

        .question-footer {
          display: flex;
          justify-content: flex-end;
          gap: 15px;
        }

        .submit-btn {
          padding: 14px 32px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(66, 133, 244, 0.3);
        }

        .submit-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .next-btn {
          padding: 14px 32px;
          background: #34A853;
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .next-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(52, 168, 83, 0.3);
        }

        .info-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          border: 1px solid #eaeaea;
        }

        .info-card h3 {
          font-size: 1.2rem;
          margin-bottom: 20px;
          color: #1a1a1a;
        }

        .info-list {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
        }

        .info-list li {
          color: #666;
          font-size: 0.95rem;
        }

        @media (max-width: 768px) {
          .question-card {
            padding: 25px;
          }
          .question-text {
            font-size: 1.2rem;
          }
        }
      `}</style>

      {/* Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">
            <span className="gradient-text">Adaptive Assessments</span>
          </h1>
          <p className="page-subtitle">
            Questions adjust to your skill level in real-time for optimal learning
          </p>
        </div>
      </section>

      {/* Assessment Area */}
      <section className="assessment-section">
        <div className="container">
          <div className="assessment-header">
            <div className="difficulty-indicator">
              <span className="indicator-label">Current Level:</span>
              <span className="indicator-value" style={{ 
                color: difficulty === 'easy' ? '#34A853' : 
                       difficulty === 'medium' ? '#FBBC05' : '#EA4335' 
              }}>
                {difficulty.toUpperCase()}
              </span>
            </div>
            <div className="timer">
              <span className="timer-icon">⏱️</span>
              <span className="timer-value">{formatTime(timeLeft)}</span>
            </div>
          </div>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="question-card">
            <div className="question-header">
              <span className="question-number">Question {currentQuestion + 1}/{currentQuestions.length}</span>
              <span className="question-topic">Topic: {difficulty === 'easy' ? 'Basics' : difficulty === 'medium' ? 'Core Concepts' : 'Advanced'}</span>
            </div>

            <h2 className="question-text">
              {currentQuestions[currentQuestion].question}
            </h2>

            <div className="options-list">
              {currentQuestions[currentQuestion].options.map((option, index) => (
                <div 
                  key={index}
                  className={`option-item ${selectedAnswer === index ? 'selected' : ''}`}
                  onClick={() => !showExplanation && setSelectedAnswer(index)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="option-text">{option}</span>
                </div>
              ))}
            </div>

            {showExplanation && (
              <div className="explanation-box">
                <p><strong>Explanation:</strong> {currentQuestions[currentQuestion].explanation}</p>
              </div>
            )}

            <div className="question-footer">
              {!showExplanation ? (
                <button 
                  className="submit-btn"
                  onClick={handleAnswer}
                  disabled={selectedAnswer === null}
                >
                  Submit Answer
                </button>
              ) : (
                <button 
                  className="next-btn"
                  onClick={handleNext}
                >
                  {currentQuestion === currentQuestions.length - 1 ? 'Finish Assessment' : 'Next Question'}
                </button>
              )}
            </div>
          </div>

          <div className="info-card">
            <h3>How Adaptive Assessments Work</h3>
            <ul className="info-list">
              <li>✓ Questions adjust based on your performance</li>
              <li>✓ Correct answers increase difficulty</li>
              <li>✓ Wrong answers provide detailed explanations</li>
              <li>✓ Real-time skill level tracking</li>
              <li>✓ Personalized question selection</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}