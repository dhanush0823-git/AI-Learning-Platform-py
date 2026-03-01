'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const faqs = [
    {
      category: 'Getting Started',
      icon: '🚀',
      questions: [
        { q: 'How do I create an account?', a: 'Click on "Sign Up" in the top right corner and fill in your details. You\'ll need your student email and registration number.' },
        { q: 'How do I enroll in a course?', a: 'Browse courses from the Courses page, click on any course, and click "Enroll Now". The course will be added to your dashboard.' },
        { q: 'Is the platform free?', a: 'Yes, all courses are completely free for engineering students. Just register with your college email.' },
        { q: 'How do I access my dashboard?', a: 'Click on "Dashboard" in the navigation menu after logging in.' }
      ]
    },
    {
      category: 'Learning Path',
      icon: '🎯',
      questions: [
        { q: 'How does AI personalize my learning?', a: 'Our AI analyzes your performance, time spent, and assessment results to adapt content difficulty and recommend next topics.' },
        { q: 'Can I change my department?', a: 'Yes, go to Profile Settings and update your department. Your courses will be updated accordingly.' },
        { q: 'How are recommendations generated?', a: 'Based on your progress, strengths, and weaknesses, plus comparison with similar students in your department.' },
        { q: 'What is a personalized learning path?', a: 'It\'s a custom sequence of modules tailored to your learning style, pace, and goals.' }
      ]
    },
    {
      category: 'Assessments',
      icon: '📝',
      questions: [
        { q: 'How do adaptive assessments work?', a: 'Questions get harder when you answer correctly, easier when you struggle. This helps find your optimal learning level.' },
        { q: 'Can I retake assessments?', a: 'Yes, unlimited attempts to help you learn better. Your progress tracks improvement over time.' },
        { q: 'How is my score calculated?', a: 'Based on correct answers and difficulty level. Harder questions are worth more points.' },
        { q: 'What happens after an assessment?', a: 'You get detailed feedback, explanations, and recommendations for next steps.' }
      ]
    },
    {
      category: 'AI Features',
      icon: '🤖',
      questions: [
        { q: 'What is the AI Learning Assistant?', a: 'It\'s a 24/7 chatbot that helps with doubts, explains concepts, and provides study tips.' },
        { q: 'How does skill heatmap work?', a: 'Visualizes your strengths (green) and weaknesses (red) across different topics based on performance.' },
        { q: 'What is early warning system?', a: 'Predicts if you might drop off or struggle, allowing for timely intervention and support.' },
        { q: 'How accurate are predictions?', a: 'Our ML models are trained on thousands of students and are 85% accurate in identifying at-risk students.' }
      ]
    },
    {
      category: 'Technical Support',
      icon: '⚙️',
      questions: [
        { q: 'What browsers are supported?', a: 'Chrome, Firefox, Safari, and Edge (latest versions).' },
        { q: 'Is there a mobile app?', a: 'Coming soon! Currently the website is fully responsive on mobile.' },
        { q: 'How do I report a bug?', a: 'Use the Contact page or email support@ailearning.com' },
        { q: 'Can I access offline?', a: 'Not yet, but we\'re working on offline access for downloaded content.' }
      ]
    }
  ];

  const filteredFaqs = selectedCategory === 'all' 
    ? faqs 
    : faqs.filter(f => f.category.toLowerCase() === selectedCategory.toLowerCase());

  const categories = ['all', 'getting started', 'learning path', 'assessments', 'ai features', 'technical support'];

  return (
    <div className="help-page">
      <style jsx>{`
        .help-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          padding: 60px 0;
        }

        .container {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .page-header {
          text-align: center;
          margin-bottom: 50px;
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

        .search-box {
          max-width: 600px;
          margin: 30px auto;
          display: flex;
          gap: 10px;
        }

        .search-box input {
          flex: 1;
          padding: 15px 20px;
          border: 2px solid #eaeaea;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s;
        }

        .search-box input:focus {
          outline: none;
          border-color: #4285F4;
        }

        .search-btn {
          padding: 15px 30px;
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .search-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(66, 133, 244, 0.3);
        }

        .category-filters {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 40px;
        }

        .category-btn {
          padding: 8px 20px;
          border-radius: 20px;
          background: #f8f9fa;
          color: #666;
          border: 1px solid #eaeaea;
          cursor: pointer;
          transition: all 0.3s;
          text-transform: capitalize;
        }

        .category-btn:hover {
          background: #eaeaea;
        }

        .category-btn.active {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          color: white;
          border-color: transparent;
        }

        .faq-section {
          margin-bottom: 50px;
        }

        .faq-category {
          background: white;
          border-radius: 16px;
          padding: 30px;
          margin-bottom: 30px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.06);
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .category-icon {
          font-size: 2rem;
        }

        .category-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a1a1a;
        }

        .faq-item {
          border-bottom: 1px solid #eaeaea;
          padding: 20px 0;
        }

        .faq-item:last-child {
          border-bottom: none;
        }

        .faq-question {
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .question-icon {
          color: #4285F4;
        }

        .faq-answer {
          color: #666;
          line-height: 1.6;
          padding-left: 25px;
        }

        .contact-section {
          background: linear-gradient(135deg, #4285F4 0%, #34A853 100%);
          border-radius: 16px;
          padding: 50px;
          text-align: center;
          color: white;
        }

        .contact-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .contact-text {
          font-size: 1.1rem;
          margin-bottom: 30px;
          opacity: 0.9;
        }

        .contact-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
        }

        .contact-btn {
          padding: 15px 30px;
          background: white;
          color: #4285F4;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .contact-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }

        @media (max-width: 768px) {
          .page-title {
            font-size: 2rem;
          }
          .search-box {
            flex-direction: column;
          }
          .contact-buttons {
            flex-direction: column;
          }
        }
      `}</style>

      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1 className="page-title">
            How can we <span className="gradient-text">help you?</span>
          </h1>
          <p className="page-subtitle">
            Find answers to common questions or get in touch with our support team
          </p>
          
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-btn">Search</button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          {filteredFaqs.map((category, index) => (
            <div key={index} className="faq-category">
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h2 className="category-title">{category.category}</h2>
              </div>
              {category.questions.map((faq, idx) => (
                <div key={idx} className="faq-item">
                  <div className="faq-question">
                    <span className="question-icon">❓</span>
                    {faq.q}
                  </div>
                  <div className="faq-answer">{faq.a}</div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="contact-section">
          <h2 className="contact-title">Still need help?</h2>
          <p className="contact-text">Our support team is available 24/7 to assist you</p>
          <div className="contact-buttons">
            <Link href="/contact" className="contact-btn">Contact Support</Link>
            <Link href="/contact" className="contact-btn">Send Message</Link>
          </div>
        </div>
      </div>
    </div>
  );
}