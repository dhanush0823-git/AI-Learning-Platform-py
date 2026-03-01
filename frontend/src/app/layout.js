'use client';
import { useState, useEffect } from 'react';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [student, setStudent] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const studentData = localStorage.getItem('student');
    if (studentData) {
      setIsLoggedIn(true);
      setStudent(JSON.parse(studentData));
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('student');
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setStudent(null);
    router.push('/');
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Navigation Bar */}
        <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
          <div className="nav-container">
            <div className="nav-brand">
              <Link href="/" className="logo-link">
                <div className="logo-wrapper">
                  <div className="logo-icon-wrapper">
                    <span className="logo-icon">🎓</span>
                    <div className="logo-glow"></div>
                  </div>
                  <div className="logo-text-section">
                    <span className="logo-text">AI Learning Platform</span>
                    <span className="logo-subtext">Smart Education System</span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="nav-main">
              <div className="nav-links">
                <Link href="/" className={`nav-item ${pathname === '/' ? 'nav-item-active' : ''}`}>
                  <span className="nav-icon">🏠</span>
                  <span className="nav-label">Home</span>
                </Link>
                <Link href="/courses" className={`nav-item ${pathname.includes('/courses') ? 'nav-item-active' : ''}`}>
                  <span className="nav-icon">📚</span>
                  <span className="nav-label">Courses</span>
                </Link>
                <Link href="/learn" className={`nav-item ${pathname.includes('/learn') ? 'nav-item-active' : ''}`}>
                  <span className="nav-icon">🎯</span>
                  <span className="nav-label">Learning Path</span>
                </Link>
                <Link href="/assessments" className={`nav-item ${pathname.includes('/assessments') ? 'nav-item-active' : ''}`}>
                  <span className="nav-icon">📝</span>
                  <span className="nav-label">Assessments</span>
                </Link>
                <Link href="/dashboard" className={`nav-item ${pathname.includes('/dashboard') ? 'nav-item-active' : ''}`}>
                  <span className="nav-icon">📊</span>
                  <span className="nav-label">Dashboard</span>
                </Link>
              </div>
            </div>

            <div className="nav-user">
              {isLoggedIn ? (
                <div className="user-profile">
                  <div className="user-avatar">
                    <span className="avatar-text">{student?.name?.charAt(0).toUpperCase() || 'U'}</span>
                    <div className="avatar-online"></div>
                  </div>
                  <div className="user-info">
                    <span className="user-name">{student?.name || 'Student'}</span>
                    <span className="user-role">{student?.role || 'Learner'}</span>
                  </div>
                  <div className="user-actions">
                    <button onClick={handleLogout} className="logout-btn">Logout</button>
                  </div>
                </div>
              ) : (
                <div className="auth-section">
                  <Link href="/auth/login" className="auth-btn login-btn">
                    <span className="auth-icon">🔑</span>
                    <span>Log In</span>
                  </Link>
                  <Link href="/auth/register" className="auth-btn signup-btn">
                    <span className="auth-icon">✨</span>
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </nav>

        <main>{children}</main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-container">
            <div className="footer-main">
              <div className="footer-brand">
                <div className="logo">
                  <span className="logo-icon">🎓</span>
                  <span className="logo-text">AI Learning Platform</span>
                </div>
                <p className="footer-description">
                  Smart education system for engineering colleges with AI-powered learning.
                </p>
              </div>
              <div className="footer-links">
                <div className="link-group">
                  <h4>Platform</h4>
                  <Link href="/courses">Courses</Link>
                  <Link href="/dashboard">Dashboard</Link>
                  <Link href="/assessments">Assessments</Link>
                  <Link href="/progress">Progress</Link>
                </div>
                <div className="link-group">
                  <h4>Support</h4>
                  <Link href="/help">Help Center</Link>
                  <Link href="/contact">Contact Us</Link>
                  <Link href="/privacy">Privacy Policy</Link>
                  <Link href="/terms">Terms of Service</Link>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© 2026 AI Learning Platform. Smart Education System for Engineering Colleges.</p>
              <div className="tech-info">
                <span>System Status: Operational</span>
                <span>AI Assistant: Online 🤖</span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}