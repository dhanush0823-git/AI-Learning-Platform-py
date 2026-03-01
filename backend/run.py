from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
from typing import Optional
import sqlite3
import uvicorn
import json

app = FastAPI(
    title="AI Learning Platform",
    description="Complete Learning Management System",
    version="4.0.0",
    docs_url="/docs"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============ DATABASE SETUP ============
def get_db():
    conn = sqlite3.connect('learning.db')
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()
    
    # Students table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reg_no TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        department TEXT NOT NULL,
        password TEXT NOT NULL,
        level TEXT DEFAULT 'beginner',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    ''')
    
    # Courses table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        department TEXT NOT NULL,
        difficulty TEXT DEFAULT 'beginner',
        total_modules INTEGER DEFAULT 5
    )
    ''')
    
    # Modules table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS modules (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        course_id INTEGER,
        module_number INTEGER,
        title TEXT NOT NULL,
        description TEXT,
        FOREIGN KEY (course_id) REFERENCES courses(id)
    )
    ''')
    
    # Lessons table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS lessons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        module_id INTEGER,
        lesson_number INTEGER,
        title TEXT NOT NULL,
        content TEXT,
        duration INTEGER DEFAULT 10,
        lesson_type TEXT DEFAULT 'video',
        FOREIGN KEY (module_id) REFERENCES modules(id)
    )
    ''')
    
    # Progress tracking
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS lesson_progress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER,
        lesson_id INTEGER,
        status TEXT DEFAULT 'not_started',
        time_spent INTEGER DEFAULT 0,
        completed_at TIMESTAMP,
        notes TEXT,
        FOREIGN KEY (student_id) REFERENCES students(id),
        FOREIGN KEY (lesson_id) REFERENCES lessons(id)
    )
    ''')
    
    conn.commit()
    conn.close()

# Initialize database
init_db()

# ============ MODELS ============
class StudentRegister(BaseModel):
    reg_no: str
    name: str
    email: str
    department: str
    password: str

class StudentLogin(BaseModel):
    reg_no: str
    password: str

# ============ AUTH ENDPOINTS ============
@app.post("/api/auth/register")
def register_student(student: StudentRegister):
    conn = get_db()
    cursor = conn.cursor()
    
    # Check if exists
    cursor.execute("SELECT id FROM students WHERE reg_no = ? OR email = ?", 
                   (student.reg_no, student.email))
    if cursor.fetchone():
        conn.close()
        raise HTTPException(400, "Student already exists")
    
    # Simple password storage (in real app, use bcrypt)
    cursor.execute('''
    INSERT INTO students (reg_no, name, email, department, password)
    VALUES (?, ?, ?, ?, ?)
    ''', (student.reg_no, student.name, student.email, 
          student.department.upper(), student.password))
    
    student_id = cursor.lastrowid
    conn.commit()
    conn.close()
    
    return {
        "message": "Registration successful",
        "student_id": student_id,
        "name": student.name,
        "department": student.department
    }

@app.post("/api/auth/login")
def login_student(credentials: StudentLogin):
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute('''
    SELECT id, reg_no, name, department, level, password 
    FROM students WHERE reg_no = ?
    ''', (credentials.reg_no,))
    
    student = cursor.fetchone()
    conn.close()
    
    if not student:
        raise HTTPException(401, "Invalid credentials")
    
    # Simple password check
    if student['password'] != credentials.password:
        raise HTTPException(401, "Invalid credentials")
    
    return {
        "message": "Login successful",
        "student": {
            "id": student['id'],
            "reg_no": student['reg_no'],
            "name": student['name'],
            "department": student['department'],
            "level": student['level']
        }
    }

# ============ COURSES ============
@app.get("/api/courses")
def get_courses(department: Optional[str] = None):
    conn = get_db()
    cursor = conn.cursor()
    
    query = "SELECT * FROM courses"
    params = []
    
    if department:
        query += " WHERE department = ?"
        params.append(department.upper())
    
    cursor.execute(query, params)
    courses = cursor.fetchall()
    conn.close()
    
    return [
        {
            "id": course['id'],
            "title": course['title'],
            "description": course['description'],
            "department": course['department'],
            "difficulty": course['difficulty'],
            "total_modules": course['total_modules']
        }
        for course in courses
    ]

# ============ SEED DATA ============
@app.post("/api/seed")
def seed_data():
    conn = get_db()
    cursor = conn.cursor()
    
    departments = ["CSE", "ECE", "AIML", "MECH", "AERO"]
    
    for dept in departments:
        # Add 5 courses per department
        for i in range(1, 6):
            difficulty = "beginner" if i <= 2 else "intermediate" if i <= 4 else "advanced"
            
            cursor.execute('''
            INSERT INTO courses (title, description, department, difficulty)
            VALUES (?, ?, ?, ?)
            ''', (
                f"{dept} Course {i}: {difficulty.title()} Level",
                f"Learn {dept} concepts at {difficulty} level",
                dept,
                difficulty
            ))
            
            course_id = cursor.lastrowid
            
            # Add 5 modules per course
            for mod_num in range(1, 6):
                cursor.execute('''
                INSERT INTO modules (course_id, module_number, title, description)
                VALUES (?, ?, ?, ?)
                ''', (
                    course_id,
                    mod_num,
                    f"Module {mod_num}: {dept} Fundamentals",
                    f"Module {mod_num} covering essential {dept} topics"
                ))
                
                module_id = cursor.lastrowid
                
                # Add 8 lessons per module
                for les_num in range(1, 9):
                    cursor.execute('''
                    INSERT INTO lessons (module_id, lesson_number, title, content, lesson_type, duration)
                    VALUES (?, ?, ?, ?, ?, ?)
                    ''', (
                        module_id,
                        les_num,
                        f"Lesson {les_num}: Topic {les_num}",
                        f"This is lesson content for {dept} course, module {mod_num}, lesson {les_num}.",
                        "video" if les_num % 2 == 0 else "reading",
                        15
                    ))
    
    # Create a sample student
    cursor.execute('''
    INSERT OR IGNORE INTO students (reg_no, name, email, department, password)
    VALUES (?, ?, ?, ?, ?)
    ''', ("CSE2024001", "John Doe", "john@example.com", "CSE", "password123"))
    
    conn.commit()
    conn.close()
    
    return {
        "message": "Database seeded successfully",
        "courses": 25,
        "modules": 125,
        "lessons": 1000
    }

# ============ STUDENT DASHBOARD ============
@app.get("/api/student/{student_id}/dashboard")
def get_dashboard(student_id: int):
    conn = get_db()
    cursor = conn.cursor()
    
    # Get student info
    cursor.execute("SELECT * FROM students WHERE id = ?", (student_id,))
    student = cursor.fetchone()
    
    if not student:
        conn.close()
        raise HTTPException(404, "Student not found")
    
    # Get enrolled courses
    cursor.execute('''
    SELECT c.* FROM courses c
    JOIN students s ON s.department = c.department
    WHERE s.id = ?
    ''', (student_id,))
    
    courses = cursor.fetchall()
    
    # Get progress
    cursor.execute('''
    SELECT COUNT(*) as completed FROM lesson_progress 
    WHERE student_id = ? AND status = 'completed'
    ''', (student_id,))
    
    progress = cursor.fetchone()
    
    conn.close()
    
    return {
        "student": {
            "id": student['id'],
            "name": student['name'],
            "reg_no": student['reg_no'],
            "department": student['department'],
            "level": student['level']
        },
        "stats": {
            "courses_available": len(courses),
            "lessons_completed": progress['completed'] if progress else 0,
            "enrollment_date": student['created_at']
        },
        "courses": [
            {
                "id": course['id'],
                "title": course['title'],
                "difficulty": course['difficulty']
            }
            for course in courses[:3]  # Show first 3
        ]
    }

# ============ HEALTH & ROOT ============
@app.get("/")
def root():
    return {
        "message": "🎓 AI Learning Platform v4.0",
        "status": "operational",
        "version": "4.0.0",
        "endpoints": [
            "POST /api/auth/register - Register student",
            "POST /api/auth/login - Login",
            "GET /api/courses - Get courses",
            "POST /api/seed - Seed database",
            "GET /api/student/{id}/dashboard - Student dashboard"
        ]
    }

@app.get("/health")
def health():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

# ============ RUN ============
if __name__ == "__main__":
    print("🚀 Starting AI Learning Platform v4.0...")
    print("📚 Database: learning.db")
    print("🌐 Server: http://127.0.0.1:8001")  # Changed to 8001
    print("📖 Docs: http://127.0.0.1:8001/docs")  # Changed to 8001
    uvicorn.run(app, host="127.0.0.1", port=8001)  # Changed to 8001