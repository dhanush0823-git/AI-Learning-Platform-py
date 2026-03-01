'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CoursesPage() {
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
    { code: 'AERO', name: 'Aeronautical', icon: '✈️', color: '#8B5CF6' }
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
    { id: 6, title: 'Machine Learning Concepts', department: 'AIML', difficulty: 'intermediate', description: 'Core machine learning algorithms and models', total_modules: 12 },
    { id: 7, title: 'Advanced Web Development', department: 'CSE', difficulty: 'advanced', description: 'Full-stack development with modern frameworks', total_modules: 14 },
    { id: 8, title: 'VLSI Design', department: 'ECE', difficulty: 'advanced', description: 'Very Large Scale Integration circuit design', total_modules: 11 },
    { id: 9, title: 'Deep Learning', department: 'AIML', difficulty: 'advanced', description: 'Neural networks and deep learning architectures', total_modules: 13 }
  ];

  return (
    <div className="courses-page">
      <style jsx>{`
        .courses-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }

        .courses-header {
          padding: 80px 0 60px;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          border-bottom: 1px solid #eaeaea;
        }

        .header-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 60px;
        }

        .header-content {
          flex: 1;
        }

        .header-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 24px;
          color: #1a1a1a;
        }

        .gradient-text {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .header-subtitle {
          font-size: 1.25rem;
          color: #666;
          margin-bottom: 40px;
          max-width: 600px;
        }

        .header-stats {
          display: flex;
          gap: 30px;
        }

        .stat-card {
          background: white;
          border: 1px solid #eaeaea;
          border-radius: 12px;
          padding: 20px;
          min-width: 180px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }

        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          color: #4285F4;
          margin-bottom: 8px;
        }

        .stat-label {
          color: #666;
          font-size: 0.9rem;
        }

        .header-illustration {
          flex-shrink: 0;
        }

        .illustration-icon {
          font-size: 120px;
          color: #4285F4;
          opacity: 0.8;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 16px;
          text-align: center;
        }

        .section-subtitle {
          color: #666;
          font-size: 1.1rem;
          text-align: center;
          margin-bottom: 60px;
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
          cursor: pointer;
          transition: all 0.3s;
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
        }

        .department-card h3 {
          font-size: 1.5rem;
          margin-bottom: 8px;
          color: #1a1a1a;
        }

        .department-card p {
          color: #666;
          margin-bottom: 15px;
        }

        .course-count {
          display: inline-block;
          background: rgba(66, 133, 244, 0.1);
          color: #4285F4;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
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
          border: 2px solid #eaeaea;
          cursor: pointer;
          transition: all 0.3s;
        }

        .all-departments-btn.active {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-color: transparent;
        }

        .all-departments-btn:hover {
          background: #eaeaea;
          transform: translateY(-2px);
        }

        .courses-section {
          padding: 80px 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
        }

        .courses-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          flex-wrap: wrap;
          gap: 30px;
        }

        .courses-title {
          font-size: 2.2rem;
          color: #1a1a1a;
          margin-bottom: 10px;
          font-weight: 800;
        }

        .courses-subtitle {
          color: #666;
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
        }

        .difficulty-btn {
          padding: 8px 16px;
          border-radius: 20px;
          border: 1px solid #eaeaea;
          background: white;
          cursor: pointer;
          transition: all 0.3s;
        }

        .difficulty-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .results-info {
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

        .no-courses {
          text-align: center;
          padding: 60px;
          background: white;
          border-radius: 12px;
        }

        .reset-btn {
          margin-top: 20px;
          padding: 12px 28px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .reset-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(66, 133, 244, 0.25);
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
          transition: all 0.3s;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }

        .course-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          border-color: #4285F4;
        }

        .course-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .course-badges {
          display: flex;
          gap: 8px;
        }

        .difficulty-badge {
          padding: 6px 12px;
          border-radius: 16px;
          color: white;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .department-badge {
          padding: 6px 12px;
          border-radius: 16px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .modules-count {
          color: #666;
          font-size: 0.85rem;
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
        }

        .course-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .course-duration {
          color: #666;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .enroll-btn {
          padding: 10px 20px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.3s;
          text-decoration: none;
        }

        .enroll-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(66, 133, 244, 0.25);
        }

        @media (max-width: 1024px) {
          .header-container {
            flex-direction: column;
            text-align: center;
          }
          .header-stats {
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .header-title {
            font-size: 2.5rem;
          }
          .courses-controls {
            flex-direction: column;
            align-items: flex-start;
          }
          .courses-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Header Section */}
      <section className="courses-header">
        <div className="header-container">
          <div className="header-content">
            <h1 className="header-title">
              Browse All <span className="gradient-text">Engineering Courses</span>
            </h1>
            <p className="header-subtitle">
              Choose from 25+ structured courses across 5 engineering departments with AI-powered personalized learning paths
            </p>
            <div className="header-stats">
              <div className="stat-card">
                <span className="stat-number">5+</span>
                <span className="stat-label">Engineering Departments</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">25+</span>
                <span className="stat-label">Structured Courses</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Interactive Lessons</span>
              </div>
            </div>
          </div>
          <div className="header-illustration">
            <div className="illustration-icon">📚</div>
          </div>
        </div>
      </section>

      {/* Department Selection */}
      <section className="departments-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Choose Your Department</h2>
            <p className="section-subtitle">
              Access department-specific courses tailored to your engineering field
            </p>
          </div>
          
          <div className="departments-grid">
            {departments.filter(dept => dept.code !== 'ALL').map(dept => (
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
              View All Departments
            </button>
          </div>
        </div>
      </section>

      {/* Main Courses */}
      <section className="courses-section">
        <div className="section-container">
          <div className="courses-controls">
            <div>
              <h2 className="courses-title">Browse All Courses</h2>
              <p className="courses-subtitle">
                {department === 'ALL' 
                  ? 'Choose from 25+ courses across 5 engineering departments' 
                  : `Courses in ${departments.find(d => d.code === department)?.name}`}
              </p>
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

          <div className="results-info">
            <p>
              Showing {courses.length} courses 
              {department !== 'ALL' && ` in ${departments.find(d => d.code === department)?.name}`}
              {difficulty !== 'ALL' && ` at ${difficulty} level`}
            </p>
          </div>

          {loading ? (
            <div className="loading">
              <div className="loader"></div>
              <p>Loading courses...</p>
            </div>
          ) : courses.length === 0 ? (
            <div className="no-courses">
              <p>No courses found for the selected filters.</p>
              <button className="reset-btn" onClick={() => { setDepartment('ALL'); setDifficulty('ALL'); }}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="courses-grid">
              {courses.map(course => {
                const deptInfo = departments.find(d => d.code === course.department);
                const diffInfo = difficulties.find(d => d.value === course.difficulty);
                
                return (
                  <div key={course.id} className="course-card">
                    <div className="course-header">
                      <div className="course-badges">
                        <span className="difficulty-badge" style={{ background: diffInfo?.color || '#666' }}>
                          {course.difficulty.toUpperCase()}
                        </span>
                        <span className="department-badge" style={{ background: `${deptInfo?.color}20`, color: deptInfo?.color }}>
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
        </div>
      </section>
    </div>
  );
}