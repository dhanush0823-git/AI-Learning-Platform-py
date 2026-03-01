'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ProgressPage() {
  const [student, setStudent] = useState(null);
  const [timeframe, setTimeframe] = useState('weekly');

  useEffect(() => {
    const studentData = localStorage.getItem('student');
    if (studentData) {
      setStudent(JSON.parse(studentData));
    }
  }, []);

  const progressData = {
    overall: 65,
    weekly: [40, 55, 45, 60, 70, 65, 75],
    monthly: [45, 55, 60, 65, 62, 68, 70, 72, 75, 78, 80, 82],
    subjects: [
      { name: 'Data Structures', progress: 70, color: '#4285F4', total: 12, completed: 8 },
      { name: 'Algorithms', progress: 55, color: '#34A853', total: 10, completed: 5 },
      { name: 'Database', progress: 80, color: '#FBBC05', total: 8, completed: 6 },
      { name: 'Networking', progress: 45, color: '#EA4335', total: 10, completed: 4 }
    ],
    achievements: [
      { id: 1, title: 'Quick Learner', description: 'Completed 5 modules in a week', icon: '⚡', date: '2 days ago' },
      { id: 2, title: 'Perfect Score', description: 'Got 100% in assessment', icon: '🎯', date: '1 week ago' },
      { id: 3, title: '7-Day Streak', description: 'Learned for 7 days straight', icon: '🔥', date: '2 weeks ago' },
      { id: 4, title: 'Early Bird', description: 'Completed module before deadline', icon: '🐦', date: '3 weeks ago' }
    ],
    timeSpent: {
      daily: 45,
      weekly: 315,
      monthly: 1260
    }
  };

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="progress-page">
      <style jsx>{`
        .progress-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          padding: 40px 0 60px;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .page-header {
          margin-bottom: 40px;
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

        .timeframe-selector {
          display: flex;
          gap: 10px;
          margin: 20px 0;
        }

        .timeframe-btn {
          padding: 8px 20px;
          border-radius: 20px;
          background: #f8f9fa;
          color: #666;
          border: 1px solid #eaeaea;
          cursor: pointer;
          transition: all 0.3s;
        }

        .timeframe-btn:hover {
          background: #eaeaea;
        }

        .timeframe-btn.active {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-color: transparent;
        }

        .progress-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }

        .progress-card {
          background: white;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          border: 1px solid #eaeaea;
        }

        .card-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .overall-progress {
          text-align: center;
          margin-bottom: 30px;
        }

        .progress-circle {
          position: relative;
          width: 150px;
          height: 150px;
          margin: 0 auto 20px;
        }

        .progress-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 2rem;
          font-weight: 700;
          color: #4285F4;
        }

        .progress-stats {
          display: flex;
          justify-content: space-around;
          margin-top: 20px;
        }

        .stat-item {
          text-align: center;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #4285F4;
          display: block;
        }

        .stat-label {
          color: #666;
          font-size: 0.85rem;
        }

        .subject-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .subject-item {
          width: 100%;
        }

        .subject-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .subject-name {
          font-weight: 600;
          color: #1a1a1a;
        }

        .subject-percent {
          color: #666;
        }

        .subject-bar {
          height: 8px;
          background: #eaeaea;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 5px;
        }

        .subject-fill {
          height: 100%;
          transition: width 0.3s ease;
        }

        .subject-detail {
          display: flex;
          justify-content: space-between;
          color: #666;
          font-size: 0.85rem;
        }

        .weekly-stats {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          height: 200px;
          margin-top: 30px;
        }

        .day-bar {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .bar {
          width: 30px;
          background: linear-gradient(to top, #4285F4, #34A853);
          border-radius: 6px 6px 0 0;
          transition: height 0.3s ease;
        }

        .day-label {
          font-size: 0.8rem;
          color: #666;
        }

        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 20px;
        }

        .achievement-item {
          text-align: center;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 12px;
          transition: all 0.3s;
        }

        .achievement-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
        }

        .achievement-icon {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }

        .achievement-title {
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 8px;
        }

        .achievement-description {
          color: #666;
          font-size: 0.85rem;
          line-height: 1.4;
          margin-bottom: 10px;
        }

        .achievement-date {
          color: #999;
          font-size: 0.75rem;
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: 2rem;
          }
          .progress-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1 className="page-title">
            Your <span className="gradient-text">Learning Progress</span>
          </h1>
          <p className="page-subtitle">
            Track your achievements and monitor your learning journey across all courses
          </p>
          
          <div className="timeframe-selector">
            <button 
              className={`timeframe-btn ${timeframe === 'weekly' ? 'active' : ''}`}
              onClick={() => setTimeframe('weekly')}
            >
              Weekly
            </button>
            <button 
              className={`timeframe-btn ${timeframe === 'monthly' ? 'active' : ''}`}
              onClick={() => setTimeframe('monthly')}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Progress Grid */}
        <div className="progress-grid">
          {/* Overall Progress */}
          <div className="progress-card">
            <h2 className="card-title">📊 Overall Progress</h2>
            <div className="overall-progress">
              <div className="progress-circle">
                <svg width="150" height="150">
                  <circle cx="75" cy="75" r="70" fill="none" stroke="#eaeaea" strokeWidth="8" />
                  <circle 
                    cx="75" cy="75" r="70" 
                    fill="none" 
                    stroke="#4285F4" 
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 70}`}
                    strokeDashoffset={`${2 * Math.PI * 70 * (1 - progressData.overall / 100)}`}
                    transform="rotate(-90 75 75)"
                  />
                </svg>
                <span className="progress-text">{progressData.overall}%</span>
              </div>
              <div className="progress-stats">
                <div className="stat-item">
                  <span className="stat-value">{progressData.timeSpent.daily}m</span>
                  <span className="stat-label">Daily Avg</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{progressData.timeSpent.weekly}m</span>
                  <span className="stat-label">This Week</span>
                </div>
              </div>
            </div>
          </div>

          {/* Subject Progress */}
          <div className="progress-card">
            <h2 className="card-title">📚 Subject Progress</h2>
            <div className="subject-list">
              {progressData.subjects.map((subject, index) => (
                <div key={index} className="subject-item">
                  <div className="subject-header">
                    <span className="subject-name">{subject.name}</span>
                    <span className="subject-percent">{subject.progress}%</span>
                  </div>
                  <div className="subject-bar">
                    <div 
                      className="subject-fill" 
                      style={{ width: `${subject.progress}%`, background: subject.color }}
                    />
                  </div>
                  <div className="subject-detail">
                    <span>{subject.completed}/{subject.total} modules</span>
                    <span>{subject.completed * 100 / subject.total}% complete</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Activity */}
          <div className="progress-card">
            <h2 className="card-title">📈 {timeframe === 'weekly' ? 'Weekly' : 'Monthly'} Activity</h2>
            <div className="weekly-stats">
              {(timeframe === 'weekly' ? days : months.slice(0, 7)).map((label, index) => (
                <div key={label} className="day-bar">
                  <div 
                    className="bar" 
                    style={{ 
                      height: `${timeframe === 'weekly' ? progressData.weekly[index] : progressData.monthly[index]}px` 
                    }}
                  />
                  <span className="day-label">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="progress-card">
            <h2 className="card-title">🏆 Achievements</h2>
            <div className="achievements-grid">
              {progressData.achievements.map(achievement => (
                <div key={achievement.id} className="achievement-item">
                  <div className="achievement-icon">{achievement.icon}</div>
                  <div className="achievement-title">{achievement.title}</div>
                  <div className="achievement-description">{achievement.description}</div>
                  <div className="achievement-date">{achievement.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}