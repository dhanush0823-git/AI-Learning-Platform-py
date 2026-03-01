from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class Student(Base):
    __tablename__ = 'students'
    
    id = Column(Integer, primary_key=True, index=True)
    reg_no = Column(String(50), unique=True, index=True, nullable=False)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    department = Column(String(50), nullable=False)
    password = Column(String(200), nullable=False)
    level = Column(String(20), default='beginner')
    created_at = Column(DateTime, default=datetime.now)
    
    # Relationships
    enrollments = relationship("Enrollment", back_populates="student")
    lesson_progress = relationship("LessonProgress", back_populates="student")
    assessments = relationship("Assessment", back_populates="student")

class Course(Base):
    __tablename__ = 'courses'
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text)
    department = Column(String(50), nullable=False)
    difficulty = Column(String(20), default='beginner')
    total_modules = Column(Integer, default=5)
    
    # Relationships
    modules = relationship("Module", back_populates="course")
    enrollments = relationship("Enrollment", back_populates="course")

class Module(Base):
    __tablename__ = 'modules'
    
    id = Column(Integer, primary_key=True, index=True)
    course_id = Column(Integer, ForeignKey('courses.id'), nullable=False)
    module_number = Column(Integer, nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text)
    
    # Relationships
    course = relationship("Course", back_populates="modules")
    lessons = relationship("Lesson", back_populates="module")
    assessments = relationship("Assessment", back_populates="module")

class Lesson(Base):
    __tablename__ = 'lessons'
    
    id = Column(Integer, primary_key=True, index=True)
    module_id = Column(Integer, ForeignKey('modules.id'), nullable=False)
    lesson_number = Column(Integer, nullable=False)
    title = Column(String(200), nullable=False)
    content = Column(Text)
    video_url = Column(String(500))
    duration = Column(Integer, default=10)
    lesson_type = Column(String(50), default='video')
    
    # Relationships
    module = relationship("Module", back_populates="lessons")
    progress = relationship("LessonProgress", back_populates="lesson")

class LessonProgress(Base):
    __tablename__ = 'lesson_progress'
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey('students.id'), nullable=False)
    lesson_id = Column(Integer, ForeignKey('lessons.id'), nullable=False)
    status = Column(String(20), default='not_started')
    time_spent = Column(Integer, default=0)
    completed_at = Column(DateTime)
    notes = Column(Text)
    
    # Relationships
    student = relationship("Student", back_populates="lesson_progress")
    lesson = relationship("Lesson", back_populates="progress")

class Assessment(Base):
    __tablename__ = 'assessments'
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey('students.id'), nullable=False)
    module_id = Column(Integer, ForeignKey('modules.id'))
    assessment_type = Column(String(50))
    score = Column(Float, default=0.0)
    total_questions = Column(Integer, default=10)
    time_taken = Column(Integer, default=0)
    completed_at = Column(DateTime, default=datetime.now)
    answers = Column(JSON)
    
    # Relationships
    student = relationship("Student", back_populates="assessments")
    module = relationship("Module", back_populates="assessments")

class Enrollment(Base):
    __tablename__ = 'enrollments'
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey('students.id'), nullable=False)
    course_id = Column(Integer, ForeignKey('courses.id'), nullable=False)
    enrolled_at = Column(DateTime, default=datetime.now)
    progress = Column(Float, default=0.0)
    completed = Column(Boolean, default=False)
    completed_at = Column(DateTime)
    
    # Relationships
    student = relationship("Student", back_populates="enrollments")
    course = relationship("Course", back_populates="enrollments")