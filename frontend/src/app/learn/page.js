'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LearningPathPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [student, setStudent] = useState(null);
  const [currentModule, setCurrentModule] = useState(1);
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Hi! I\'m your AI learning assistant. How can I help you today?' }
  ]);
  const [userInput, setUserInput] = useState('');
  const router = useRouter();

  useEffect(() => {
    const studentData = localStorage.getItem('student');
    if (studentData) {
      setIsLoggedIn(true);
      setStudent(JSON.parse(studentData));
    }
  }, []);

  const learningPath = {
    department: 'CSE',
    course: 'Data Structures & Algorithms',
    progress: 65,
    currentTopic: 'Binary Trees',
    recommendations: [
      { time: '7-9 PM', reason: 'Your peak focus hours', duration: '45 min' },
      { topic: 'Graph Algorithms', priority: 'High', reason: 'Weak area detected' }
    ],
    modules: [
      { id: 1, title: 'Arrays & Strings', completed: true, duration: '2 hrs' },
      { id: 2, title: 'Linked Lists', completed: true, duration: '2.5 hrs' },
      { id: 3, title: 'Stacks & Queues', completed: true, duration: '2 hrs' },
      { id: 4, title: 'Trees & Binary Trees', completed: false, duration: '3 hrs' },
      { id: 5, title: 'Graphs', completed: false, duration: '3.5 hrs' },
      { id: 6, title: 'Sorting Algorithms', completed: false, duration: '2.5 hrs' }
    ]
  };

  const handleSendMessage = () => {
    if (!userInput.trim()) return;
    
    setChatMessages([...chatMessages, { type: 'user', text: userInput }]);
    
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        type: 'bot', 
        text: getAIResponse(userInput) 
      }]);
    }, 1000);
    
    setUserInput('');
  };

  const getAIResponse = (input) => {
    if (input.toLowerCase().includes('time')) {
      return 'Based on your learning patterns, I recommend studying between 7-9 PM. Your focus is highest during this time.';
    }
    if (input.toLowerCase().includes('help')) {
      return 'I can help you with DSA concepts, practice questions, or study tips. What would you like to know?';
    }
    if (input.toLowerCase().includes('tree')) {
      return 'Binary trees are hierarchical data structures. Each node has at most 2 children. Would you like me to explain traversal methods?';
    }
    if (input.toLowerCase().includes('graph')) {
      return 'Graphs are nonlinear data structures consisting of nodes and edges. They\'re used in networking, social media, and pathfinding.';
    }
    if (input.toLowerCase().includes('array')) {
      return 'Arrays are collections of elements stored at contiguous memory locations. They provide O(1) access time.';
    }
    return 'I understand your question. Let me help you with that. Would you like a detailed explanation or practice problems?';
  };

  return (
    <div className="learning-path-page">
      <style jsx>{`
        .learning-path-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }

        .page-header {
          padding: 60px 0 40px;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          border-bottom: 1px solid #eaeaea;
        }

        .container {
          max-width: 1200px;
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

        .main-section {
          padding: 40px 0 80px;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: 30px;
        }

        .course-info-card {
          background: white;
          border: 1px solid #eaeaea;
          border-radius: 16px;
          padding: 25px;
          margin-bottom: 25px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }

        .course-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .dept-badge {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 20px;
          color: white;
          font-weight: 600;
          font-size: 0.85rem;
          margin-bottom: 12px;
          background: #4285F4;
        }

        .course-name {
          font-size: 1.5rem;
          color: #1a1a1a;
          font-weight: 700;
        }

        .progress-circle {
          position: relative;
          width: 80px;
          height: 80px;
        }

        .progress-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-weight: 700;
          color: #4285F4;
        }

        .current-topic {
          padding: 15px;
          background: rgba(66, 133, 244, 0.05);
          border-radius: 10px;
        }

        .topic-label {
          color: #666;
          margin-right: 10px;
        }

        .topic-name {
          font-weight: 600;
          color: #4285F4;
        }

        .recommendations-card {
          background: white;
          border: 1px solid #eaeaea;
          border-radius: 16px;
          padding: 25px;
          margin-bottom: 25px;
        }

        .card-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 20px;
        }

        .rec-item {
          display: flex;
          gap: 15px;
          padding: 15px 0;
          border-bottom: 1px solid #eaeaea;
        }

        .rec-item:last-child {
          border-bottom: none;
        }

        .rec-icon {
          font-size: 1.5rem;
        }

        .rec-detail {
          color: #666;
          font-size: 0.9rem;
          margin-top: 5px;
        }

        .modules-card {
          background: white;
          border: 1px solid #eaeaea;
          border-radius: 16px;
          padding: 25px;
        }

        .module-list {
          margin-bottom: 25px;
        }

        .module-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          border-bottom: 1px solid #eaeaea;
          cursor: pointer;
          transition: all 0.3s;
        }

        .module-item:hover {
          background: rgba(66, 133, 244, 0.05);
        }

        .module-item.active {
          background: rgba(66, 133, 244, 0.1);
          border-left: 3px solid #4285F4;
        }

        .module-item.completed {
          opacity: 0.7;
        }

        .module-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .module-title {
          font-weight: 500;
        }

        .module-duration {
          color: #666;
          font-size: 0.85rem;
        }

        .continue-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .continue-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(66, 133, 244, 0.3);
        }

        .chatbot-card {
          background: white;
          border: 1px solid #eaeaea;
          border-radius: 16px;
          overflow: hidden;
          position: sticky;
          top: 100px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }

        .chatbot-header {
          padding: 20px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chatbot-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .bot-icon {
          font-size: 1.5rem;
        }

        .bot-status {
          font-size: 0.85rem;
          padding: 4px 10px;
          background: rgba(255,255,255,0.2);
          border-radius: 20px;
        }

        .chat-messages {
          height: 400px;
          overflow-y: auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .message {
          display: flex;
          gap: 10px;
          align-items: flex-start;
        }

        .message.bot {
          justify-content: flex-start;
        }

        .message.user {
          justify-content: flex-end;
        }

        .bot-avatar {
          width: 30px;
          height: 30px;
          background: #4285F4;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .user-avatar {
          width: 30px;
          height: 30px;
          background: #34A853;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .message-content {
          max-width: 70%;
          padding: 12px 16px;
          border-radius: 12px;
          font-size: 0.9rem;
        }

        .message.bot .message-content {
          background: #f0f2f5;
          color: #1a1a1a;
        }

        .message.user .message-content {
          background: #4285F4;
          color: white;
        }

        .chat-input {
          display: flex;
          padding: 15px;
          border-top: 1px solid #eaeaea;
        }

        .chat-input input {
          flex: 1;
          padding: 12px;
          border: 1px solid #eaeaea;
          border-radius: 8px 0 0 8px;
          font-size: 0.9rem;
        }

        .chat-input button {
          padding: 12px 20px;
          background: #4285F4;
          color: white;
          border: none;
          border-radius: 0 8px 8px 0;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .chat-input button:hover {
          background: #3367d6;
        }

        .suggested-questions {
          padding: 15px;
          border-top: 1px solid #eaeaea;
        }

        .suggested-questions p {
          color: #666;
          font-size: 0.85rem;
          margin-bottom: 10px;
        }

        .question-chips {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .question-chips button {
          padding: 8px 15px;
          background: #f0f2f5;
          border: none;
          border-radius: 20px;
          font-size: 0.85rem;
          color: #666;
          cursor: pointer;
          transition: all 0.3s;
        }

        .question-chips button:hover {
          background: #e0e0e0;
        }

        @media (max-width: 1024px) {
          .content-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">
            Your <span className="gradient-text">Personalized Learning Path</span>
          </h1>
          <p className="page-subtitle">
            AI-customized journey based on your performance and learning style
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-section">
        <div className="container">
          <div className="content-grid">
            {/* Left Column - Learning Path */}
            <div className="left-column">
              {/* Course Info */}
              <div className="course-info-card">
                <div className="course-header">
                  <div>
                    <span className="dept-badge">{learningPath.department}</span>
                    <h2 className="course-name">{learningPath.course}</h2>
                  </div>
                  <div className="progress-circle">
                    <svg width="80" height="80">
                      <circle cx="40" cy="40" r="36" fill="none" stroke="#eaeaea" strokeWidth="4" />
                      <circle 
                        cx="40" cy="40" r="36" 
                        fill="none" 
                        stroke="#4285F4" 
                        strokeWidth="4"
                        strokeDasharray={`${2 * Math.PI * 36}`}
                        strokeDashoffset={`${2 * Math.PI * 36 * (1 - learningPath.progress / 100)}`}
                        transform="rotate(-90 40 40)"
                      />
                    </svg>
                    <span className="progress-text">{learningPath.progress}%</span>
                  </div>
                </div>
                <div className="current-topic">
                  <span className="topic-label">Currently Learning:</span>
                  <span className="topic-name">{learningPath.currentTopic}</span>
                </div>
              </div>

              {/* Study Recommendations */}
              <div className="recommendations-card">
                <h3 className="card-title">AI Study Recommendations</h3>
                <div className="rec-item">
                  <span className="rec-icon">⏰</span>
                  <div>
                    <strong>Best Study Time:</strong> {learningPath.recommendations[0].time}
                    <p className="rec-detail">{learningPath.recommendations[0].reason} • {learningPath.recommendations[0].duration} sessions</p>
                  </div>
                </div>
                <div className="rec-item">
                  <span className="rec-icon">🎯</span>
                  <div>
                    <strong>Focus On:</strong> {learningPath.recommendations[1].topic}
                    <p className="rec-detail">{learningPath.recommendations[1].reason} • {learningPath.recommendations[1].priority} priority</p>
                  </div>
                </div>
              </div>

              {/* Module List */}
              <div className="modules-card">
                <h3 className="card-title">Learning Modules</h3>
                <div className="module-list">
                  {learningPath.modules.map(module => (
                    <div 
                      key={module.id} 
                      className={`module-item ${module.completed ? 'completed' : ''} ${module.id === currentModule ? 'active' : ''}`}
                      onClick={() => setCurrentModule(module.id)}
                    >
                      <div className="module-info">
                        <span className="module-status">
                          {module.completed ? '✅' : '⏳'}
                        </span>
                        <span className="module-title">{module.title}</span>
                      </div>
                      <span className="module-duration">{module.duration}</span>
                    </div>
                  ))}
                </div>
                <button className="continue-btn">Continue Learning →</button>
              </div>
            </div>

            {/* Right Column - AI Chatbot */}
            <div className="right-column">
              <div className="chatbot-card">
                <div className="chatbot-header">
                  <div className="chatbot-title">
                    <span className="bot-icon">🤖</span>
                    <h3>AI Learning Assistant</h3>
                  </div>
                  <span className="bot-status">Online</span>
                </div>
                
                <div className="chat-messages">
                  {chatMessages.map((msg, index) => (
                    <div key={index} className={`message ${msg.type}`}>
                      {msg.type === 'bot' && <span className="bot-avatar">AI</span>}
                      <div className="message-content">{msg.text}</div>
                      {msg.type === 'user' && <span className="user-avatar">You</span>}
                    </div>
                  ))}
                </div>
                
                <div className="chat-input">
                  <input 
                    type="text" 
                    placeholder="Ask me anything about your course..." 
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button onClick={handleSendMessage}>Send</button>
                </div>
                
                <div className="suggested-questions">
                  <p>Suggested:</p>
                  <div className="question-chips">
                    <button onClick={() => setUserInput('When should I study?')}>Best study time?</button>
                    <button onClick={() => setUserInput('Help with trees')}>Explain trees</button>
                    <button onClick={() => setUserInput('Practice problems')}>Practice problems</button>
                    <button onClick={() => setUserInput('What are arrays?')}>Arrays explained</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}