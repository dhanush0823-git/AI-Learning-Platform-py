'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock login - for testing
    const mockStudent = {
      id: 123,
      name: 'John Doe',
      email: formData.email || 'test@example.com',
      department: 'Computer Science',
      level: 'beginner',
      reg_no: 'AI2023001'
    };
    
    // Store in localStorage
    localStorage.setItem('student', JSON.stringify(mockStudent));
    localStorage.setItem('token', 'mock-token-' + Date.now());
    
    // Redirect to dashboard
    setTimeout(() => {
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '100px auto',
      padding: '30px',
      background: 'white',
      borderRadius: '10px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Login to AI Learning Platform</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px' }}>Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
            placeholder="Enter your email"
          />
        </div>
        
        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '8px' }}>Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
            placeholder="Enter your password"
          />
        </div>
        
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, #4285F4 0%, #34A853 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '20px' }}>
        Don't have an account? <Link href="/auth/register" style={{ color: '#4285F4' }}>Sign Up</Link>
      </p>
      
      {/* Quick Test Button */}
      <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
        <button
          onClick={() => {
            const mockStudent = {
              id: 123,
              name: 'Test User',
              email: 'test@example.com',
              department: 'CSE',
              level: 'beginner',
              reg_no: 'AI2024001'
            };
            
            localStorage.setItem('student', JSON.stringify(mockStudent));
            localStorage.setItem('token', 'mock-token-' + Date.now());
            
            alert('Test login successful! Going to dashboard...');
            router.push('/dashboard');
          }}
          style={{
            width: '100%',
            padding: '10px',
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Quick Test Login (Any credentials)
        </button>
      </div>
    </div>
  );
}