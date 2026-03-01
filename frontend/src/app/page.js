'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState('ALL');
  const [difficulty, setDifficulty] = useState('ALL');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [student, setStudent] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const studentData = localStorage.getItem('student');
    if (studentData) {
      setIsLoggedIn(true);
      setStudent(JSON.parse(studentData));
    }
    fetchCourses();
  }, [department, difficulty]);

  const fetchCourses = async () => {
    try {
      let url = 'http://localhost:8001/api/courses';
      const params = new URLSearchParams();
      
      if (department !== 'ALL') params.append('department', department);
      if (difficulty !== 'ALL') params.append('difficulty', difficulty);
      
      if (params.toString()) url += `?${params.toString()}`;
      
      const response = await axios.get(url);
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setCourses(sampleCourses);
    } finally {
      setLoading(false);
    }
  };

  const departments = [
    { code: 'ALL', name: 'All Departments' },
    { code: 'CSE', name: 'Computer Science', icon: '💻', color: '#4285F4' },
    { code: 'ECE', name: 'Electronics', icon: '🔌', color: '#34A853' },
    { code: 'AIML', name: 'AI & ML', icon: '🤖', color: '#EA4335' },
    { code: 'MECH', name: 'Mechanical', icon: '⚙️', color: '#FBBC05' },
    { code: 'AERO', name: 'Aeronautical', icon: '✈️', color: '#8A2BE2' }
  ];

  const displayDepartments = [
    { code: 'CSE', name: 'Computer Science & Engineering', icon: '💻', color: '#4285F4' },
    { code: 'ECE', name: 'Electronics & Communication', icon: '🔌', color: '#34A853' },
    { code: 'AIML', name: 'AI & Machine Learning', icon: '🤖', color: '#EA4335' },
    { code: 'MECH', name: 'Mechanical Engineering', icon: '⚙️', color: '#FBBC05' },
    { code: 'AERO', name: 'Aeronautical Engineering', icon: '✈️', color: '#8A2BE2' }
  ];

  const difficulties = [
    { value: 'ALL', name: 'All Levels' },
    { value: 'beginner', name: 'Beginner', color: '#34A853' },
    { value: 'intermediate', name: 'Intermediate', color: '#FBBC05' },
    { value: 'advanced', name: 'Advanced', color: '#EA4335' }
  ];

  const sampleCourses = [
    { id: 1, title: 'Python Programming Basics', department: 'CSE', difficulty: 'beginner', description: 'Learn Python fundamentals for engineering applications', total_modules: 8 },
    { id: 2, title: 'Digital Electronics Fundamentals', department: 'ECE', difficulty: 'beginner', description: 'Introduction to digital circuits and logic design', total_modules: 6 },
    { id: 3, title: 'Introduction to AI', department: 'AIML', difficulty: 'beginner', description: 'Basic concepts of Artificial Intelligence', total_modules: 7 },
    { id: 4, title: 'Data Structures & Algorithms', department: 'CSE', difficulty: 'intermediate', description: 'Essential data structures and algorithms for problem solving', total_modules: 10 },
    { id: 5, title: 'Signal Processing', department: 'ECE', difficulty: 'intermediate', description: 'Digital signal processing techniques and applications', total_modules: 9 },
    { id: 6, title: 'Machine Learning Concepts', department: 'AIML', difficulty: 'intermediate', description: 'Core machine learning algorithms and models', total_modules: 12 }
  ];

  const foundationCourses = [
    { 
      id: 1, 
      title: 'Python Programming Basics', 
      dept: 'CSE', 
      duration: '4 weeks',
      description: 'Learn Python fundamentals for engineering applications with hands-on projects',
      icon: '🐍',
      youtubeLink: 'https://www.youtube.com/watch?v=YOUR_LINK_HERE'
    },
    { 
      id: 2, 
      title: 'Digital Electronics Fundamentals', 
      dept: 'ECE', 
      duration: '3 weeks',
      description: 'Introduction to digital circuits, logic gates and basic electronics design',
      icon: '🔌',
      youtubeLink: 'https://www.youtube.com/watch?v=YOUR_LINK_HERE'
    },
    { 
      id: 3, 
      title: 'Introduction to AI', 
      dept: 'AIML', 
      duration: '4 weeks',
      description: 'Basic concepts of Artificial Intelligence, machine learning and neural networks',
      icon: '🤖',
      youtubeLink: 'https://www.youtube.com/watch?v=YOUR_LINK_HERE'
    }
  ];

  const aiFeatures = [
    {
      title: 'AI Learning Assistant',
      description: '24/7 personalized guidance and doubt resolution using advanced AI algorithms',
      icon: '🤖',
      color: '#4285F4'
    },
    {
      title: 'Smart Progress Tracking',
      description: 'Real-time analytics and performance insights with predictive learning patterns',
      icon: '📊',
      color: '#34A853'
    },
    {
      title: 'Personalized Paths',
      description: 'AI-driven course recommendations based on your learning style and progress',
      icon: '🎯',
      color: '#EA4335'
    },
    {
      title: 'Interactive Content',
      description: 'Engaging lessons with simulations, quizzes, and hands-on projects',
      icon: '🔄',
      color: '#FBBC05'
    }
  ];

  return (
    <div className="homepage">
      <style jsx>{`
        .homepage {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }

        .hero-section {
          background: linear-gradient(135deg, #f0f7ff 0%, #ffffff 100%);
          padding: 80px 20px;
          border-bottom: 1px solid #eaeaea;
        }

        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .hero-content {
          text-align: center;
          margin-bottom: 64px;
        }

        .hero-title {
          font-size: 3rem;
          font-weight: 800;
          color: #1a1a1a;
          margin-bottom: 24px;
          line-height: 1.2;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-description {
          font-size: 1.2rem;
          color: #666;
          max-width: 800px;
          margin: 0 auto 40px;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          gap: 20px;
          justify-content: center;
        }

        .primary-btn {
          padding: 16px 36px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1.1rem;
          transition: all 0.3s;
          box-shadow: 0 6px 20px rgba(66, 133, 244, 0.25);
        }

        .primary-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(66, 133, 244, 0.35);
        }

        .secondary-btn {
          padding: 16px 36px;
          border: 2px solid #4285F4;
          color: #4285F4;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1.1rem;
          transition: all 0.3s;
          background: white;
        }

        .secondary-btn:hover {
          background: #4285F4;
          color: white;
          transform: translateY(-3px);
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 32px;
          max-width: 800px;
          margin: 0 auto;
        }

        .stat-card {
          text-align: center;
          padding: 28px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
          transition: transform 0.3s;
          border: 1px solid #eaeaea;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.12);
        }

        .stat-card h3 {
          font-size: 2.8rem;
          color: #4285F4;
          margin-bottom: 12px;
          font-weight: 800;
        }

        .stat-card p {
          color: #666;
          font-size: 1rem;
          font-weight: 600;
        }

        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .section-title {
          font-size: 2.8rem;
          font-weight: 800;
          color: #1a1a1a;
          margin-bottom: 16px;
        }

        .section-subtitle {
          text-align: center;
          color: #666;
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .departments-section {
          padding: 80px 0;
          background: white;
        }

        .departments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .department-card {
          background: white;
          border: 1px solid #eaeaea;
          border-radius: 12px;
          padding: 25px;
          text-align: center;
          transition: all 0.3s ease;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          height: 220px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .department-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
        }

        .department-card.active {
          border-color: #4285F4;
          box-shadow: 0 5px 20px rgba(66, 133, 244, 0.15);
        }

        .department-icon {
          font-size: 2.5rem;
          margin-bottom: 15px;
          transition: transform 0.3s;
        }

        .department-card:hover .department-icon {
          transform: scale(1.05);
        }

        .department-info h3 {
          font-size: 1.5rem;
          margin-bottom: 8px;
          color: #1a1a1a;
          font-weight: 700;
        }

        .department-info p {
          color: #666;
          font-size: 0.9rem;
          margin-bottom: 15px;
          line-height: 1.4;
        }

        .course-count {
          display: inline-block;
          background: rgba(66, 133, 244, 0.1);
          color: #4285F4;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          border: 1px solid rgba(66, 133, 244, 0.2);
        }

        .filter-all-container {
          text-align: center;
        }

        .all-departments-btn {
          padding: 12px 28px;
          background: #f8f9fa;
          color: #666;
          border-radius: 10px;
          font-weight: 600;
          font-size: 1rem;
          transition: all 0.3s;
          border: 2px solid #eaeaea;
        }

        .all-departments-btn.active {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-color: transparent;
          box-shadow: 0 4px 12px rgba(66, 133, 244, 0.2);
        }

        .all-departments-btn:hover {
          background: #eaeaea;
          transform: translateY(-2px);
        }

        .foundation-section {
          padding: 80px 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
        }

        .foundation-courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }

        .foundation-course-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          transition: all 0.3s;
          border: 1px solid #eaeaea;
          min-height: 400px;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .foundation-course-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #4285F4, #34A853);
        }

        .foundation-course-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.12);
        }

        .foundation-course-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .course-icon {
          font-size: 2.5rem;
          background: rgba(66, 133, 244, 0.1);
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .course-header-info {
          flex: 1;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .course-dept {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .course-duration {
          color: #666;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .foundation-course-title {
          font-size: 1.4rem;
          color: #1a1a1a;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .foundation-course-description {
          color: #666;
          margin-bottom: 20px;
          line-height: 1.6;
          flex-grow: 1;
        }

        .youtube-link-section {
          margin-bottom: 20px;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 8px;
          border-left: 4px solid #FF0000;
        }

        .youtube-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          background: #FF0000;
          color: white;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.3s;
          text-decoration: none;
        }

        .youtube-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(255, 0, 0, 0.3);
        }

        .foundation-course-actions {
          display: flex;
          gap: 12px;
          margin-top: auto;
        }

        .foundation-view-btn {
          flex: 1;
          padding: 12px 20px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-radius: 8px;
          font-weight: 600;
          text-align: center;
          transition: all 0.3s;
        }

        .foundation-view-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(66, 133, 244, 0.3);
        }

        .foundation-demo-btn {
          padding: 12px 20px;
          background: #f8f9fa;
          color: #666;
          border-radius: 8px;
          font-weight: 500;
          border: 1px solid #eaeaea;
          transition: all 0.3s;
        }

        .foundation-demo-btn:hover {
          background: #eaeaea;
          transform: translateY(-2px);
        }

        .ai-features-section {
          padding: 80px 0;
          background: white;
        }

        .ai-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
        }

        .ai-feature-card {
          background: white;
          border-radius: 12px;
          padding: 25px;
          text-align: center;
          border: 1px solid #eaeaea;
          transition: all 0.3s;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          min-height: 280px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .ai-feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .ai-feature-icon {
          font-size: 2.5rem;
          margin-bottom: 20px;
        }

        .ai-feature-title {
          font-size: 1.2rem;
          color: #1a1a1a;
          margin-bottom: 12px;
          font-weight: 700;
        }

        .ai-feature-description {
          color: #666;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .courses-section {
          padding: 80px 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
        }

        .courses-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
          flex-wrap: wrap;
          gap: 25px;
        }

        .header-left h1 {
          font-size: 2.2rem;
          color: #1a1a1a;
          margin-bottom: 10px;
          font-weight: 800;
        }

        .header-left p {
          color: #666;
          font-size: 1rem;
        }

        .difficulty-filter {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .difficulty-filter label {
          font-weight: 600;
          color: #4a5568;
        }

        .difficulty-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .difficulty-btn {
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.3s;
          border: 1px solid #eaeaea;
          background: white;
          cursor: pointer;
        }

        .difficulty-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .courses-info {
          margin-bottom: 30px;
          padding: 20px;
          background: white;
          border-radius: 10px;
          color: #666;
          border: 1px solid #eaeaea;
        }

        .loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 80px;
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

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 25px;
        }

        .course-card {
          background: white;
          border: 1px solid #eaeaea;
          border-radius: 12px;
          padding: 25px;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
        }

        .course-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          border-color: #4285F4;
        }

        .course-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .course-badges {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .difficulty-badge {
          padding: 6px 12px;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: 600;
          color: white;
        }

        .department-badge {
          padding: 6px 12px;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .course-title {
          font-size: 1.3rem;
          color: #1a1a1a;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .course-description {
          color: #666;
          margin-bottom: 20px;
          line-height: 1.6;
          flex-grow: 1;
        }

        .course-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
        }

        .course-duration {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #666;
        }

        .enroll-btn {
          padding: 10px 20px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.3s;
        }

        .enroll-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(66, 133, 244, 0.25);
        }

        @media (max-width: 1024px) {
          .hero-title { font-size: 2.5rem; }
          .section-title { font-size: 2.2rem; }
          .departments-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 768px) {
          .hero-title { font-size: 2rem; }
          .hero-actions { flex-direction: column; }
          .departments-grid { grid-template-columns: repeat(2, 1fr); }
          .foundation-courses-grid { grid-template-columns: 1fr; }
          .ai-features-grid { grid-template-columns: 1fr; }
          .courses-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Smart Education System for Engineering Colleges</h1>
            <p className="hero-description">
              AI-powered personalized learning paths, department-specific courses, 
              and real-time progress tracking for engineering students.
            </p>
            <div className="hero-actions">
              {isLoggedIn ? (
                <Link href="/dashboard" className="primary-btn">Continue Learning →</Link>
              ) : (
                <>
                  <Link href="/auth/register" className="primary-btn">Get Started Free</Link>
                  <Link href="#foundation-courses" className="secondary-btn">Explore Courses</Link>
                </>
              )}
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat-card">
              <h3>5+</h3>
              <p>Engineering Departments</p>
            </div>
            <div className="stat-card">
              <h3>25+</h3>
              <p>Structured Courses</p>
            </div>
            <div className="stat-card">
              <h3>1000+</h3>
              <p>Interactive Lessons</p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="departments-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Choose Your Department</h2>
            <p className="section-subtitle">
              Access department-specific courses tailored to your engineering field
            </p>
          </div>
          
          <div className="departments-grid">
            {displayDepartments.map(dept => (
              <div 
                key={dept.code} 
                className={`department-card ${department === dept.code ? 'active' : ''}`}
                onClick={() => setDepartment(dept.code)}
                style={{ borderTop: `4px solid ${dept.color}` }}
              >
                <div className="department-icon" style={{ color: dept.color }}>
                  {dept.icon}
                </div>
                <div className="department-info">
                  <h3>{dept.code}</h3>
                  <p>{dept.name}</p>
                </div>
                <div className="course-count">25+ Courses</div>
              </div>
            ))}
          </div>
          
          <div className="filter-all-container">
            <button 
              className={`all-departments-btn ${department === 'ALL' ? 'active' : ''}`}
              onClick={() => setDepartment('ALL')}
            >
              All Departments
            </button>
          </div>
        </div>
      </section>

      {/* Foundation Courses */}
      <section className="foundation-section" id="foundation-courses">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Foundation Courses</h2>
            <p className="section-subtitle">
              Start your learning journey with these essential beginner courses
            </p>
          </div>
          
          <div className="foundation-courses-grid">
            {foundationCourses.map(course => (
              <div key={course.id} className="foundation-course-card">
                <div className="foundation-course-header">
                  <div className="course-icon">{course.icon}</div>
                  <div className="course-header-info">
                    <span className="course-dept">{course.dept}</span>
                    <span className="course-duration">{course.duration}</span>
                  </div>
                </div>
                <h3 className="foundation-course-title">{course.title}</h3>
                <p className="foundation-course-description">{course.description}</p>
                
                <div className="youtube-link-section">
                  <a 
                    href={course.youtubeLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="youtube-btn"
                  >
                    <span className="youtube-icon">▶️</span>
                    Watch YouTube Tutorial
                  </a>
                </div>
                
                <div className="foundation-course-actions">
                  <Link href={`/courses/${course.id}`} className="foundation-view-btn">
                    Start Learning →
                  </Link>
                  <button className="foundation-demo-btn">
                    Preview Course
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="ai-features-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">AI-Powered Learning Features</h2>
            <p className="section-subtitle">
              Experience next-generation education with our intelligent platform
            </p>
          </div>
          
          <div className="ai-features-grid">
            {aiFeatures.map((feature, index) => (
              <div key={index} className="ai-feature-card">
                <div className="ai-feature-icon">
                  {feature.icon}
                </div>
                <h3 className="ai-feature-title">{feature.title}</h3>
                <p className="ai-feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section">
        <div className="section-container">
          <div className="courses-header">
            <div className="header-left">
              <h1>Browse All Courses</h1>
              <p>Choose from 25+ courses across 5 engineering departments</p>
            </div>
            
            <div className="difficulty-filter">
              <label>Filter by Level:</label>
              <div className="difficulty-buttons">
                {difficulties.map(diff => (
                  <button
                    key={diff.value}
                    className={`difficulty-btn ${difficulty === diff.value ? 'active' : ''}`}
                    onClick={() => setDifficulty(diff.value)}
                    style={diff.color ? { 
                      background: difficulty === diff.value ? diff.color : '#f8f9fa',
                      color: difficulty === diff.value ? 'white' : '#666'
                    } : {}}
                  >
                    {diff.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {loading ? (
            <div className="loading">
              <div className="loader"></div>
              <p>Loading courses...</p>
            </div>
          ) : (
            <>
              <div className="courses-info">
                <p>
                  Showing {courses.length} courses 
                  {department !== 'ALL' && ` in ${departments.find(d => d.code === department)?.name}`}
                  {difficulty !== 'ALL' && ` at ${difficulty} level`}
                </p>
              </div>

              {courses.length === 0 ? (
                <div className="no-courses">
                  <p>No courses found for the selected filters.</p>
                  <button 
                    className="reset-btn"
                    onClick={() => {
                      setDepartment('ALL');
                      setDifficulty('ALL');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="courses-grid">
                  {courses.slice(0, 6).map(course => {
                    const deptInfo = departments.find(d => d.code === course.department);
                    const diffInfo = difficulties.find(d => d.value === course.difficulty);
                    
                    return (
                      <div key={course.id} className="course-card">
                        <div className="course-header">
                          <div className="course-badges">
                            <span 
                              className="difficulty-badge"
                              style={{ background: diffInfo?.color || '#666' }}
                            >
                              {course.difficulty.toUpperCase()}
                            </span>
                            <span 
                              className="department-badge"
                              style={{ 
                                background: deptInfo?.color ? `${deptInfo.color}20` : '#f0f0f0',
                                color: deptInfo?.color || '#666'
                              }}
                            >
                              {course.department}
                            </span>
                          </div>
                          <span className="modules-count">📚 {course.total_modules} Modules</span>
                        </div>
                        
                        <h3 className="course-title">{course.title}</h3>
                        <p className="course-description">{course.description}</p>
                        
                        <div className="course-footer">
                          <span className="course-duration">⏱️ Self-paced</span>
                          <Link href={`/learn/${course.id}`} className="enroll-btn">
                            View Details →
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}