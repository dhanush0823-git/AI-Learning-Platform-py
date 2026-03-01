'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: 'CSE',
    level: 'beginner'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Try Node.js backend first
      const response = await axios.post('http://localhost:8001/api/students/register', formData);
      
      if (response.data.success) {
        // Store student data
        localStorage.setItem('student', JSON.stringify(response.data.student));
        localStorage.setItem('token', response.data.token);
        setSuccess('Registration successful! Redirecting to dashboard...');
        
        // Redirect after 2 seconds
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      }
    } catch (error1) {
      console.log('Node.js backend failed, trying Python...');
      
      try {
        // Try Python backend
        const response = await axios.post('http://localhost:8001/api/auth/register', {
          reg_no: `AI${Date.now().toString().slice(-4)}`,
          name: formData.name,
          email: formData.email,
          department: formData.department,
          password: formData.password
        });
        
        // Store student data
        localStorage.setItem('student', JSON.stringify({
          id: response.data.student_id,
          name: formData.name,
          email: formData.email,
          department: formData.department,
          level: formData.level,
          reg_no: `AI${Date.now().toString().slice(-4)}`
        }));
        
        setSuccess('Registration successful! Redirecting to dashboard...');
        
        // Redirect after 2 seconds
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      } catch (error2) {
        console.log('Both backends failed, using mock registration');
        
        // MOCK REGISTRATION - FOR TESTING ONLY
        const mockStudent = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          department: formData.department,
          level: formData.level,
          reg_no: `AI${Date.now().toString().slice(-4)}`
        };
        
        localStorage.setItem('student', JSON.stringify(mockStudent));
        localStorage.setItem('token', 'mock-token-' + Date.now());
        
        setSuccess('Mock Registration successful! Redirecting to dashboard...');
        
        setTimeout(() => {
          router.push('/dashboard');
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '50px auto',
      padding: '30px',
      background: 'white',
      borderRadius: '10px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Create Account</h2>
      
      {error && (
        <div style={{
          padding: '10px',
          background: '#ffebee',
          color: '#c62828',
          borderRadius: '5px',
          marginBottom: '20px'
        }}>
          {error}
        </div>
      )}
      
      {success && (
        <div style={{
          padding: '10px',
          background: '#e8f5e9',
          color: '#2e7d32',
          borderRadius: '5px',
          marginBottom: '20px'
        }}>
          {success}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
            placeholder="Enter your full name"
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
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
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
            placeholder="Create a password"
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
          >
            <option value="CSE">Computer Science</option>
            <option value="ECE">Electronics</option>
            <option value="AIML">AI & ML</option>
            <option value="MECH">Mechanical</option>
            <option value="AERO">Aeronautical</option>
          </select>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Level</label>
          <select
            name="level"
            value={formData.level}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              fontSize: '16px'
            }}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, #4285F4 0%, #34A853 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? 'Registering...' : 'Create Account'}
        </button>
      </form>
      
      <p style={{ textAlign: 'center', marginTop: '20px' }}>
        Already have an account? <Link href="/auth/login" style={{ color: '#4285F4' }}>Log In</Link>
      </p>
      
      {/* Test Button - Direct Access */}
      <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
        <p style={{ textAlign: 'center', color: '#666' }}>For testing only:</p>
        <button
          onClick={() => {
            // Create mock user directly
            const mockStudent = {
              id: 123,
              name: 'Test Student',
              email: 'test@example.com',
              department: 'CSE',
              level: 'beginner',
              reg_no: 'AI2024001'
            };
            
            localStorage.setItem('student', JSON.stringify(mockStudent));
            localStorage.setItem('token', 'mock-token-' + Date.now());
            
            alert('Test user created! Redirecting to dashboard...');
            router.push('/dashboard');
          }}
          style={{
            width: '100%',
            padding: '10px',
            background: '#FF9800',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            marginTop: '10px',
            cursor: 'pointer'
          }}
        >
          Quick Test Login (Skip Registration)
        </button>
      </div>
    </div>
  );
}