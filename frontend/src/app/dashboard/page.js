'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Link from 'next/link';

export default function DashboardPage() {
  const [student, setStudent] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('overview');
  const router = useRouter();

  useEffect(() => {
    const studentData = localStorage.getItem('student');
    
    if (!studentData) {
      const mockStudent = {
        id: 123,
        name: 'Test Student',
        email: 'test@example.com',
        department: 'Computer Science',
        level: 'intermediate',
        reg_no: 'AI2024001'
      };
      
      localStorage.setItem('student', JSON.stringify(mockStudent));
      localStorage.setItem('token', 'mock-token-' + Date.now());
      
      setStudent(mockStudent);
      fetchDashboardData(mockStudent.id);
    } else {
      setStudent(JSON.parse(studentData));
      fetchDashboardData(JSON.parse(studentData).id);
    }
  }, []);

  const fetchDashboardData = async (studentId) => {
    try {
      const mockData = {
        stats: {
          courses_available: 25,
          enrolled_courses: 3,
          lessons_completed: 12,
          total_progress: 45,
          upcoming_assessments: 2,
          streak_days: 7
        },
        courses: [
          { id: 1, title: 'Python Programming', department: 'CSE', difficulty: 'beginner', progress: 65, next_lesson: 'Functions & Modules' },
          { id: 2, title: 'Machine Learning Basics', department: 'AIML', difficulty: 'intermediate', progress: 30, next_lesson: 'Linear Regression' },
          { id: 3, title: 'Digital Electronics', department: 'ECE', difficulty: 'beginner', progress: 80, next_lesson: 'Logic Gates' }
        ],
        recent_activity: [
          { id: 1, course: 'Python Programming', action: 'Completed lesson', time: '2 hours ago', icon: '✅' },
          { id: 2, course: 'Machine Learning', action: 'Took assessment', time: 'Yesterday', icon: '📝' },
          { id: 3, course: 'Digital Electronics', action: 'Started new module', time: '2 days ago', icon: '🚀' }
        ],
        recommendations: [
          { id: 1, title: 'Data Structures', reason: 'Based on your Python progress', level: 'Intermediate' },
          { id: 2, title: 'Neural Networks', reason: 'Next step after ML basics', level: 'Advanced' }
        ],
        heatmap: [
          { skill: 'Arrays', score: 85, color: '#34A853' },
          { skill: 'Linked Lists', score: 70, color: '#FBBC05' },
          { skill: 'Trees', score: 45, color: '#EA4335' },
          { skill: 'Graphs', score: 30, color: '#EA4335' },
          { skill: 'Sorting', score: 60, color: '#FBBC05' },
          { skill: 'DP', score: 25, color: '#EA4335' }
        ],
        riskLevel: 'Low',
        studyRecommendation: {
          bestTime: '7-9 PM',
          duration: '45 min',
          focus: 'Tree Algorithms'
        }
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <style jsx>{`
          .loading-screen {
            min-height: 70vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 20px;
          }
          .loader {
            width: 50px;
            height: 50px;
            border: 3px solid #f3f3f3;
            border-top: 3px solid #4285F4;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
        <div className="loader"></div>
        <h3>Loading your dashboard...</h3>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <style jsx>{`
        .dashboard-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          padding: 30px 0 60px;
        }

        .dashboard-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .dashboard-header {
          background: white;
          border-radius: 20px;
          padding: 40px;
          margin-bottom: 30px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.08);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 30px;
        }

        .welcome-section h1 {
          font-size: 2.5rem;
          color: #1a1a1a;
          margin-bottom: 10px;
          font-weight: 800;
        }

        .welcome-subtitle {
          color: #666;
          font-size: 1.1rem;
        }

        .header-stats {
          display: flex;
          gap: 30px;
          flex-wrap: wrap;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 15px 25px;
          background: rgba(66, 133, 244, 0.05);
          border-radius: 15px;
          border: 1px solid rgba(66, 133, 244, 0.1);
        }

        .stat-label {
          font-size: 0.85rem;
          color: #666;
          margin-bottom: 5px;
          font-weight: 500;
        }

        .stat-value {
          font-size: 1.1rem;
          font-weight: 700;
          color: #4285F4;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
          margin-bottom: 40px;
        }

        .stat-card {
          border-radius: 20px;
          padding: 30px;
          color: white;
          display: flex;
          align-items: center;
          gap: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          transition: transform 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        .stat-icon {
          font-size: 2.5rem;
          background: rgba(255,255,255,0.2);
          width: 70px;
          height: 70px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-content h3 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 5px;
          opacity: 0.9;
        }

        .stat-number {
          font-size: 2.2rem;
          font-weight: 800;
          margin: 0;
        }

        /* Tabs */
        .tabs-container {
          margin-bottom: 30px;
        }

        .tabs {
          display: flex;
          gap: 10px;
          border-bottom: 1px solid #eaeaea;
          padding-bottom: 10px;
        }

        .tab {
          padding: 10px 20px;
          color: #666;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          border-radius: 8px;
        }

        .tab:hover {
          color: #4285F4;
          background: rgba(66, 133, 244, 0.05);
        }

        .tab.active {
          color: #4285F4;
          background: rgba(66, 133, 244, 0.1);
        }

        .dashboard-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 30px;
        }

        .content-card {
          background: white;
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 30px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.06);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .content-card h2 {
          font-size: 1.5rem;
          color: #1a1a1a;
          margin: 0;
          font-weight: 700;
        }

        .view-all-btn {
          color: #4285F4;
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.3s;
        }

        .view-all-btn:hover {
          transform: translateX(5px);
        }

        .courses-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .course-item {
          padding: 25px;
          border: 2px solid #f0f0f0;
          border-radius: 15px;
          transition: all 0.3s;
        }

        .course-item:hover {
          border-color: #4285F4;
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(66, 133, 244, 0.1);
        }

        .course-info h3 {
          font-size: 1.2rem;
          margin-bottom: 10px;
          color: #1a1a1a;
        }

        .course-meta {
          display: flex;
          gap: 10px;
          margin-bottom: 15px;
        }

        .department-badge {
          background: rgba(66, 133, 244, 0.1);
          color: #4285F4;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .difficulty-badge {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: capitalize;
        }

        .difficulty-badge.beginner {
          background: rgba(52, 168, 83, 0.1);
          color: #34A853;
        }

        .difficulty-badge.intermediate {
          background: rgba(255, 152, 0, 0.1);
          color: #FF9800;
        }

        .difficulty-badge.advanced {
          background: rgba(234, 67, 53, 0.1);
          color: #EA4335;
        }

        .next-lesson {
          color: #666;
          font-size: 0.95rem;
          margin: 0;
        }

        .course-progress {
          margin-top: 20px;
        }

        .progress-bar {
          height: 8px;
          background: #f0f0f0;
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 10px;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4285F4, #34A853);
          border-radius: 4px;
          transition: width 0.3s ease;
        }

        .progress-text {
          display: block;
          color: #666;
          font-size: 0.9rem;
          margin-bottom: 15px;
        }

        .continue-btn {
          display: inline-block;
          padding: 10px 20px;
          background: #4285F4;
          color: white;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.95rem;
          transition: all 0.3s;
        }

        .continue-btn:hover {
          background: #3367D6;
          transform: translateY(-2px);
        }

        .empty-state {
          text-align: center;
          padding: 40px;
        }

        .empty-state p {
          color: #666;
          margin-bottom: 20px;
        }

        .browse-btn {
          display: inline-block;
          padding: 12px 24px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-radius: 10px;
          font-weight: 600;
          box-shadow: 0 8px 20px rgba(66, 133, 244, 0.3);
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 15px;
          border-radius: 10px;
          background: #f8f9fa;
        }

        .activity-icon {
          font-size: 1.2rem;
        }

        .activity-details {
          flex: 1;
        }

        .activity-text {
          margin: 0 0 5px 0;
          color: #333;
        }

        .activity-time {
          font-size: 0.85rem;
          color: #666;
        }

        .quick-actions {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 18px;
          background: #f8f9fa;
          border-radius: 12px;
          color: #333;
          font-weight: 600;
          transition: all 0.3s;
        }

        .action-btn:hover {
          background: #4285F4;
          color: white;
          transform: translateX(5px);
        }

        .action-icon {
          font-size: 1.2rem;
        }

        .ai-recommendations {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          color: white;
        }

        .ai-recommendations h2 {
          color: white;
        }

        .recommendations-list {
          margin: 25px 0;
        }

        .recommendation-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: rgba(255,255,255,0.1);
          border-radius: 15px;
          margin-bottom: 15px;
        }

        .rec-icon {
          font-size: 1.5rem;
        }

        .rec-details {
          flex: 1;
        }

        .rec-details h4 {
          margin: 0 0 5px 0;
          font-size: 1.1rem;
        }

        .rec-details p {
          margin: 0 0 10px 0;
          color: rgba(255,255,255,0.8);
          font-size: 0.9rem;
        }

        .rec-level {
          display: inline-block;
          padding: 4px 10px;
          background: rgba(66, 133, 244, 0.3);
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .explore-rec {
          padding: 8px 16px;
          background: rgba(255,255,255,0.2);
          color: white;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.3s;
        }

        .explore-rec:hover {
          background: #4285F4;
          transform: translateY(-2px);
        }

        .ai-tips {
          margin-top: 20px;
          padding: 15px;
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
          font-size: 0.95rem;
        }

        /* Heatmap Section */
        .heatmap-section {
          margin-top: 30px;
        }

        .heatmap-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 15px;
          margin-top: 20px;
        }

        .heatmap-item {
          text-align: center;
          padding: 15px;
          border-radius: 10px;
          background: #f8f9fa;
          transition: all 0.3s;
        }

        .heatmap-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .heatmap-skill {
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 8px;
        }

        .heatmap-score {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .heatmap-label {
          font-size: 0.85rem;
          color: #666;
        }

        /* Study Recommendation */
        .study-rec-card {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          padding: 25px;
          border-radius: 16px;
          margin-top: 25px;
        }

        .study-rec-title {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .study-rec-detail {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.2);
        }

        .study-rec-detail:last-child {
          border-bottom: none;
        }

        .rec-label {
          opacity: 0.9;
        }

        .rec-value {
          font-weight: 600;
        }

        /* Warning Card */
        .warning-card {
          border-left: 4px solid ${dashboardData?.riskLevel === 'Low' ? '#34A853' : 
                                    dashboardData?.riskLevel === 'Medium' ? '#FBBC05' : '#EA4335'};
        }

        .risk-indicator {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 15px;
        }

        .risk-level {
          padding: 8px 16px;
          border-radius: 20px;
          color: white;
          font-weight: 600;
          font-size: 0.9rem;
          background: ${dashboardData?.riskLevel === 'Low' ? '#34A853' : 
                     dashboardData?.riskLevel === 'Medium' ? '#FBBC05' : '#EA4335'};
        }

        .warning-message {
          color: #666;
          line-height: 1.6;
        }

        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .dashboard-content {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            text-align: center;
          }
          .header-stats {
            justify-content: center;
          }
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="dashboard-container">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-content">
            <div className="welcome-section">
              <h1>Welcome back, {student?.name}! 👋</h1>
              <p className="welcome-subtitle">
                Here's your learning overview for today
              </p>
            </div>
            <div className="header-stats">
              <div className="stat-item">
                <span className="stat-label">Current Level</span>
                <span className="stat-value">{student?.level?.toUpperCase() || 'INTERMEDIATE'}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Department</span>
                <span className="stat-value">{student?.department}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Student ID</span>
                <span className="stat-value">{student?.reg_no}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card" style={{ background: 'linear-gradient(135deg, #4285F4 0%, #34A853 100%)' }}>
            <div className="stat-icon">📚</div>
            <div className="stat-content">
              <h3>Courses Available</h3>
              <p className="stat-number">{dashboardData?.stats.courses_available || 0}</p>
            </div>
          </div>
          
          <div className="stat-card" style={{ background: 'linear-gradient(135deg, #FF9800 0%, #FF5722 100%)' }}>
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <h3>Lessons Completed</h3>
              <p className="stat-number">{dashboardData?.stats.lessons_completed || 0}</p>
            </div>
          </div>
          
          <div className="stat-card" style={{ background: 'linear-gradient(135deg, #9C27B0 0%, #673AB7 100%)' }}>
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <h3>Total Progress</h3>
              <p className="stat-number">{dashboardData?.stats.total_progress || 0}%</p>
            </div>
          </div>
          
          <div className="stat-card" style={{ background: 'linear-gradient(135deg, #00BCD4 0%, #0097A7 100%)' }}>
            <div className="stat-icon">🔥</div>
            <div className="stat-content">
              <h3>Learning Streak</h3>
              <p className="stat-number">{dashboardData?.stats.streak_days || 0} days</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs-container">
          <div className="tabs">
            <div className={`tab ${selectedTab === 'overview' ? 'active' : ''}`} onClick={() => setSelectedTab('overview')}>Overview</div>
            <div className={`tab ${selectedTab === 'heatmap' ? 'active' : ''}`} onClick={() => setSelectedTab('heatmap')}>Skill Heatmap</div>
            <div className={`tab ${selectedTab === 'analytics' ? 'active' : ''}`} onClick={() => setSelectedTab('analytics')}>Analytics</div>
          </div>
        </div>

        {/* Main Content */}
        {selectedTab === 'overview' && (
          <div className="dashboard-content">
            <div className="content-left">
              {/* Enrolled Courses */}
              <div className="content-card">
                <div className="card-header">
                  <h2>📚 Your Courses</h2>
                  <Link href="/courses" className="view-all-btn">
                    View All Courses →
                  </Link>
                </div>
                
                {dashboardData?.courses && dashboardData.courses.length > 0 ? (
                  <div className="courses-list">
                    {dashboardData.courses.map(course => (
                      <div key={course.id} className="course-item">
                        <div className="course-info">
                          <h3>{course.title}</h3>
                          <div className="course-meta">
                            <span className="department-badge">{course.department}</span>
                            <span className={`difficulty-badge ${course.difficulty}`}>
                              {course.difficulty}
                            </span>
                          </div>
                          <p className="next-lesson">Next: {course.next_lesson}</p>
                        </div>
                        <div className="course-progress">
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                          <span className="progress-text">{course.progress}% complete</span>
                          <Link href={`/learn/${course.id}`} className="continue-btn">
                            Continue →
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <p>No courses enrolled yet.</p>
                    <Link href="/courses" className="browse-btn">
                      Browse Courses
                    </Link>
                  </div>
                )}
              </div>

              {/* Recent Activity */}
              <div className="content-card">
                <h2>📋 Recent Activity</h2>
                <div className="activity-list">
                  {dashboardData?.recent_activity?.map(activity => (
                    <div key={activity.id} className="activity-item">
                      <div className="activity-icon">{activity.icon}</div>
                      <div className="activity-details">
                        <p className="activity-text">
                          {activity.action} in <strong>{activity.course}</strong>
                        </p>
                        <span className="activity-time">{activity.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="content-right">
              {/* Quick Actions */}
              <div className="content-card">
                <h2>🚀 Quick Actions</h2>
                <div className="quick-actions">
                  <Link href="/courses" className="action-btn">
                    <span className="action-icon">🔍</span>
                    <span>Browse Courses</span>
                  </Link>
                  
                  <Link href="/learn" className="action-btn">
                    <span className="action-icon">▶️</span>
                    <span>Continue Learning</span>
                  </Link>
                  
                  <Link href="/assessments" className="action-btn">
                    <span className="action-icon">📝</span>
                    <span>Take Assessment</span>
                  </Link>
                  
                  <Link href="/progress" className="action-btn">
                    <span className="action-icon">📊</span>
                    <span>View Progress Report</span>
                  </Link>
                </div>
              </div>

              {/* AI Recommendations */}
              <div className="content-card ai-recommendations">
                <h2>🤖 AI Recommendations</h2>
                <div className="recommendations-list">
                  {dashboardData?.recommendations?.map(rec => (
                    <div key={rec.id} className="recommendation-item">
                      <div className="rec-icon">⭐</div>
                      <div className="rec-details">
                        <h4>{rec.title}</h4>
                        <p>{rec.reason}</p>
                        <span className="rec-level">{rec.level}</span>
                      </div>
                      <Link href="/courses" className="explore-rec">
                        Explore
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="ai-tips">
                  <p>💡 <strong>AI Tip:</strong> Study for 30 minutes daily to maintain your learning streak!</p>
                </div>
              </div>

              {/* Early Warning System */}
              <div className="content-card warning-card">
                <h2>⚠️ Early Warning System</h2>
                <div className="warning-content">
                  <div className="risk-indicator">
                    <div className="risk-level">
                      {dashboardData?.riskLevel} Risk
                    </div>
                    <p>Based on your recent engagement patterns</p>
                  </div>
                  <div className="warning-message">
                    {dashboardData?.riskLevel === 'Low' ? (
                      'You\'re on track! Keep up the good work.'
                    ) : dashboardData?.riskLevel === 'Medium' ? (
                      'Consider increasing your study time to maintain momentum.'
                    ) : (
                      'Your engagement has dropped. Let\'s get you back on track!'
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'heatmap' && (
          <div className="content-card heatmap-section">
            <h2>📊 Department-Wise Skill Heatmap</h2>
            <p className="card-subtitle">Your strengths and areas for improvement across different topics</p>
            
            <div className="heatmap-grid">
              {dashboardData?.heatmap?.map((skill, index) => (
                <div key={index} className="heatmap-item">
                  <div className="heatmap-skill">{skill.skill}</div>
                  <div className="heatmap-score" style={{ color: skill.color }}>{skill.score}%</div>
                  <div className="heatmap-label">
                    {skill.score >= 80 ? 'Strong' : skill.score >= 50 ? 'Average' : 'Needs Work'}
                  </div>
                </div>
              ))}
            </div>

            {/* Study Recommendation Card */}
            <div className="study-rec-card">
              <div className="study-rec-title">📝 Personalized Study Recommendation</div>
              <div className="study-rec-detail">
                <span className="rec-label">Best Study Time:</span>
                <span className="rec-value">{dashboardData?.studyRecommendation.bestTime}</span>
              </div>
              <div className="study-rec-detail">
                <span className="rec-label">Recommended Duration:</span>
                <span className="rec-value">{dashboardData?.studyRecommendation.duration}</span>
              </div>
              <div className="study-rec-detail">
                <span className="rec-label">Focus Area:</span>
                <span className="rec-value">{dashboardData?.studyRecommendation.focus}</span>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'analytics' && (
          <div className="content-card">
            <h2>📈 Learning Analytics</h2>
            <p>Advanced analytics coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
}