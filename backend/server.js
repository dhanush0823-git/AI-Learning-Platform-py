const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ AI Learning Platform Backend is Running!',
    status: 'OK',
    version: '1.0.0'
  });
});

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// COURSES API - For your courses page
app.get('/api/courses', (req, res) => {
  const courses = [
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
  
  // Filter courses if department or difficulty is specified
  const { department, difficulty } = req.query;
  let filteredCourses = [...courses];
  
  if (department && department !== 'ALL') {
    filteredCourses = filteredCourses.filter(course => course.department === department);
  }
  
  if (difficulty && difficulty !== 'ALL') {
    filteredCourses = filteredCourses.filter(course => course.difficulty === difficulty);
  }
  
  res.json(filteredCourses);
});

// DASHBOARD API - For your dashboard page
app.get('/api/student/:id/dashboard', (req, res) => {
  const dashboardData = {
    student: {
      id: req.params.id,
      name: 'John Doe',
      reg_no: 'AI2023001',
      department: 'Computer Science',
      level: 'Beginner'
    },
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
    ]
  };
  
  res.json(dashboardData);
});

// STUDENT REGISTRATION API
app.post('/api/students/register', (req, res) => {
  const { name, email, password, department, level } = req.body;
  
  // Mock response
  res.json({
    success: true,
    message: 'Registration successful!',
    student: {
      id: 123,
      name: name,
      email: email,
      department: department,
      level: level,
      reg_no: 'AI' + Math.floor(1000 + Math.random() * 9000)
    },
    token: 'mock-jwt-token-' + Date.now()
  });
});

// STUDENT LOGIN API
app.post('/api/students/login', (req, res) => {
  const { email, password } = req.body;
  
  // Mock response
  res.json({
    success: true,
    message: 'Login successful!',
    student: {
      id: 123,
      name: 'John Doe',
      email: email,
      department: 'Computer Science',
      level: 'Beginner',
      reg_no: 'AI2023001'
    },
    token: 'mock-jwt-token-' + Date.now()
  });
});

// Start Server
const PORT = 8001;
app.listen(PORT, () => {
  console.log(`
  🚀 BACKEND STARTED SUCCESSFULLY!
  
  📍 Local: http://localhost:${PORT}
  
  📡 Available Endpoints:
  - GET  http://localhost:${PORT}/                    - Welcome
  - GET  http://localhost:${PORT}/health              - Health check
  - GET  http://localhost:${PORT}/api/courses         - All courses
  - GET  http://localhost:${PORT}/api/student/1/dashboard - Dashboard data
  - POST http://localhost:${PORT}/api/students/register - Register
  - POST http://localhost:${PORT}/api/students/login    - Login
  
  ⚠️  Your frontend should connect to: http://localhost:${PORT}
  `);
});