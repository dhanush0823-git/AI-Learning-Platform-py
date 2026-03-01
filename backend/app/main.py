from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from pydantic import BaseModel, EmailStr
from typing import List, Optional, Dict, Any
from datetime import datetime, timedelta
import secrets
from passlib.context import CryptContext
from sqlalchemy.orm import Session
import json
import hashlib

from app.database import SessionLocal, engine, Base
from app.models import Student, Course, Module, Lesson, LessonProgress, Assessment, Enrollment

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Learning Platform",
    description="Complete Learning Management System with AI Analytics",
    version="4.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBasic()

# Database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ============ PYDANTIC MODELS ============
class StudentRegister(BaseModel):
    reg_no: str
    name: str
    email: EmailStr
    department: str
    password: str

class StudentLogin(BaseModel):
    reg_no: str
    password: str

class StudentResponse(BaseModel):
    id: int
    reg_no: str
    name: str
    email: str
    department: str
    level: str
    created_at: datetime

class CourseCreate(BaseModel):
    title: str
    description: str
    department: str
    difficulty: str = "beginner"

class LessonProgressUpdate(BaseModel):
    lesson_id: int
    time_spent: int
    status: str = "completed"
    notes: Optional[str] = None

class AssessmentSubmit(BaseModel):
    module_id: Optional[int] = None
    assessment_type: str
    answers: Dict[str, Any]
    time_taken: int

# ============ HELPER FUNCTIONS ============
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def authenticate_student(db: Session, reg_no: str, password: str):
    student = db.query(Student).filter(Student.reg_no == reg_no).first()
    if not student:
        return False
    if not verify_password(password, student.password):
        return False
    return student

# ============ AUTH ENDPOINTS ============
@app.post("/api/auth/register", response_model=StudentResponse)
def register_student(student: StudentRegister, db: Session = Depends(get_db)):
    # Check if student already exists
    existing = db.query(Student).filter(
        (Student.reg_no == student.reg_no) | 
        (Student.email == student.email)
    ).first()
    
    if existing:
        raise HTTPException(
            status_code=400,
            detail="Student with this registration number or email already exists"
        )
    
    # Create new student
    db_student = Student(
        reg_no=student.reg_no,
        name=student.name,
        email=student.email,
        department=student.department.upper(),
        password=get_password_hash(student.password),
        level="beginner"
    )
    
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    
    return db_student

@app.post("/api/auth/login")
def login_student(credentials: StudentLogin, db: Session = Depends(get_db)):
    student = authenticate_student(db, credentials.reg_no, credentials.password)
    if not student:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid registration number or password",
            headers={"WWW-Authenticate": "Basic"},
        )
    
    return {
        "message": "Login successful",
        "student": {
            "id": student.id,
            "reg_no": student.reg_no,
            "name": student.name,
            "department": student.department,
            "level": student.level
        },
        "access_token": f"student-{student.id}-{secrets.token_hex(16)}"
    }

# ============ COURSE ENDPOINTS ============
@app.get("/api/courses", response_model=List[Dict])
def get_courses(
    department: Optional[str] = None,
    difficulty: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Course)
    
    if department:
        query = query.filter(Course.department == department.upper())
    if difficulty:
        query = query.filter(Course.difficulty == difficulty)
    
    courses = query.all()
    
    result = []
    for course in courses:
        # Calculate total lessons
        total_lessons = 0
        for module in course.modules:
            total_lessons += len(module.lessons)
        
        result.append({
            "id": course.id,
            "title": course.title,
            "description": course.description,
            "department": course.department,
            "difficulty": course.difficulty,
            "total_modules": course.total_modules,
            "total_lessons": total_lessons,
            "total_duration": course.total_duration,
            "modules": [
                {
                    "id": module.id,
                    "module_number": module.module_number,
                    "title": module.title,
                    "lesson_count": len(module.lessons)
                }
                for module in course.modules
            ]
        })
    
    return result

@app.get("/api/courses/{course_id}/modules/{module_id}")
def get_module_details(course_id: int, module_id: int, db: Session = Depends(get_db)):
    module = db.query(Module).filter(
        Module.id == module_id,
        Module.course_id == course_id
    ).first()
    
    if not module:
        raise HTTPException(404, "Module not found")
    
    return {
        "module": {
            "id": module.id,
            "title": module.title,
            "description": module.description,
            "module_number": module.module_number,
            "duration": module.duration
        },
        "lessons": [
            {
                "id": lesson.id,
                "lesson_number": lesson.lesson_number,
                "title": lesson.title,
                "duration": lesson.duration,
                "lesson_type": lesson.lesson_type,
                "has_content": bool(lesson.content or lesson.video_url)
            }
            for lesson in module.lessons
        ]
    }

# ============ PROGRESS TRACKING ============
@app.post("/api/progress/lesson")
def update_lesson_progress(
    progress: LessonProgressUpdate,
    student_id: int = 1,  # In real app, get from auth token
    db: Session = Depends(get_db)
):
    # Check if progress already exists
    existing = db.query(LessonProgress).filter(
        LessonProgress.student_id == student_id,
        LessonProgress.lesson_id == progress.lesson_id
    ).first()
    
    if existing:
        existing.status = progress.status
        existing.time_spent += progress.time_spent
        if progress.status == "completed":
            existing.completed_at = datetime.now()
        if progress.notes:
            existing.notes = progress.notes
    else:
        new_progress = LessonProgress(
            student_id=student_id,
            lesson_id=progress.lesson_id,
            status=progress.status,
            time_spent=progress.time_spent,
            completed_at=datetime.now() if progress.status == "completed" else None,
            notes=progress.notes
        )
        db.add(new_progress)
    
    db.commit()
    
    return {"message": "Progress updated successfully"}

@app.post("/api/assessments/submit")
def submit_assessment(
    assessment: AssessmentSubmit,
    student_id: int = 1,  # In real app, get from auth token
    db: Session = Depends(get_db)
):
    # Calculate score (simplified - in real app, validate answers)
    score = 0
    for answer in assessment.answers.values():
        if isinstance(answer, bool) and answer:
            score += 1
        elif isinstance(answer, str) and answer.strip():
            score += 0.5
    
    percentage = (score / 10) * 100 if assessment.answers else 0
    
    # Create assessment record
    new_assessment = Assessment(
        student_id=student_id,
        module_id=assessment.module_id,
        assessment_type=assessment.assessment_type,
        score=percentage,
        total_questions=10,
        time_taken=assessment.time_taken,
        answers=assessment.answers
    )
    
    db.add(new_assessment)
    db.commit()
    
    # Update student level based on performance
    student = db.query(Student).filter(Student.id == student_id).first()
    if student and percentage >= 80:
        if student.level == "beginner":
            student.level = "intermediate"
        elif student.level == "intermediate":
            student.level = "advanced"
        db.commit()
    
    return {
        "message": "Assessment submitted",
        "score": percentage,
        "level_up": percentage >= 80
    }

# ============ STUDENT DASHBOARD ============
@app.get("/api/student/{student_id}/dashboard")
def get_student_dashboard(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(404, "Student not found")
    
    # Get all enrollments
    enrollments = db.query(Enrollment).filter(Enrollment.student_id == student_id).all()
    
    # Calculate overall progress
    total_lessons_completed = db.query(LessonProgress).filter(
        LessonProgress.student_id == student_id,
        LessonProgress.status == "completed"
    ).count()
    
    total_time_spent = db.query(LessonProgress.time_spent).filter(
        LessonProgress.student_id == student_id
    ).all()
    total_time = sum([t[0] for t in total_time_spent if t[0]]) // 60  # Convert to minutes
    
    # Get recent assessments
    recent_assessments = db.query(Assessment).filter(
        Assessment.student_id == student_id
    ).order_by(Assessment.completed_at.desc()).limit(5).all()
    
    # AI Recommendations based on performance
    assessments = db.query(Assessment).filter(
        Assessment.student_id == student_id
    ).all()
    
    avg_score = sum([a.score for a in assessments]) / len(assessments) if assessments else 0
    
    recommendations = []
    if avg_score < 60:
        recommendations.append("Focus on foundational concepts. Review beginner modules.")
    if total_time_spent < 300:  # Less than 5 hours
        recommendations.append("Increase study time for better retention.")
    if student.department == "CSE":
        recommendations.append("Practice coding exercises daily.")
    
    return {
        "student_info": {
            "name": student.name,
            "reg_no": student.reg_no,
            "department": student.department,
            "level": student.level,
            "join_date": student.created_at
        },
        "learning_stats": {
            "courses_enrolled": len(enrollments),
            "lessons_completed": total_lessons_completed,
            "total_study_time": f"{total_time} minutes",
            "average_score": f"{avg_score:.1f}%",
            "current_streak": "3 days"  # Could calculate from progress
        },
        "enrolled_courses": [
            {
                "course_title": enrollment.course.title,
                "progress": enrollment.progress,
                "difficulty": enrollment.course.difficulty
            }
            for enrollment in enrollments[:3]
        ],
        "recent_assessments": [
            {
                "type": assessment.assessment_type,
                "score": f"{assessment.score:.1f}%",
                "date": assessment.completed_at.strftime("%d %b %Y")
            }
            for assessment in recent_assessments
        ],
        "ai_recommendations": recommendations,
        "skill_heatmap": {
            "programming": min(100, avg_score + 20),
            "theory": min(100, avg_score - 10),
            "problem_solving": min(100, avg_score + 5),
            "practical": min(100, avg_score + 15)
        }
    }

# ============ SEED DATA ============
@app.post("/api/seed")
def seed_database(db: Session = Depends(get_db)):
    """Initialize database with sample data"""
    
    # Departments and sample courses
    departments = ["CSE", "ECE", "AIML", "MECH", "AERO"]
    courses_data = {
        "CSE": [
            {"title": "Python Programming Fundamentals", "difficulty": "beginner"},
            {"title": "Data Structures and Algorithms", "difficulty": "intermediate"},
            {"title": "Machine Learning with Python", "difficulty": "advanced"},
            {"title": "Web Development Full Stack", "difficulty": "intermediate"},
            {"title": "Database Management Systems", "difficulty": "beginner"}
        ],
        "ECE": [
            {"title": "Digital Electronics", "difficulty": "beginner"},
            {"title": "Signal Processing", "difficulty": "intermediate"},
            {"title": "VLSI Design", "difficulty": "advanced"},
            {"title": "Embedded Systems", "difficulty": "intermediate"},
            {"title": "Communication Systems", "difficulty": "beginner"}
        ]
    }
    
    # Create courses with modules and lessons
    for dept in departments:
        for i, course_info in enumerate(courses_data.get(dept, [])):
            course = Course(
                title=course_info["title"],
                description=f"Comprehensive {dept} course on {course_info['title'].lower()}",
                department=dept,
                difficulty=course_info["difficulty"],
                total_modules=5
            )
            db.add(course)
            db.flush()  # Get course ID
            
            # Create 5 modules for each course
            for mod_num in range(1, 6):
                module = Module(
                    course_id=course.id,
                    module_number=mod_num,
                    title=f"Module {mod_num}: {course_info['title']} Part {mod_num}",
                    description=f"Detailed content for module {mod_num}",
                    duration=120
                )
                db.add(module)
                db.flush()
                
                # Create 8-10 lessons for each module
                for les_num in range(1, 9):
                    lesson = Lesson(
                        module_id=module.id,
                        lesson_number=les_num,
                        title=f"Lesson {les_num}: Topic {les_num}",
                        content=f"This is the detailed content for lesson {les_num}.",
                        duration=15,
                        lesson_type="video" if les_num % 2 == 0 else "reading"
                    )
                    db.add(lesson)
    
    # Create sample student
    hashed_password = get_password_hash("password123")
    student = Student(
        reg_no="CSE2024001",
        name="John Doe",
        email="john@example.com",
        department="CSE",
        password=hashed_password,
        level="beginner"
    )
    db.add(student)
    
    db.commit()
    
    return {"message": "Database seeded successfully", "courses_created": 10, "lessons_created": 400}

# ============ HEALTH CHECK ============
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "AI Learning Platform v4.0"
    }

@app.get("/")
def root():
    return {
        "message": "🎓 AI Learning Platform v4.0",
        "description": "Complete Learning Management System with AI Analytics",
        "endpoints": {
            "auth": "/api/auth/register, /api/auth/login",
            "courses": "/api/courses",
            "student": "/api/student/{id}/dashboard",
            "progress": "/api/progress/lesson",
            "assessments": "/api/assessments/submit"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)