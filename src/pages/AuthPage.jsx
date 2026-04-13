import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AuthPage.css';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Store token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Redirect to home or tutors
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container animate-fade-in">
      <div className="auth-card card">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <BookOpen className="text-primary" size={40} />
          </div>
          <h2 className="auth-title">Welcome to Talent Verse</h2>
          <p className="auth-subtitle">
            {isLogin ? 'Login to continue your learning journey.' : 'Join us and start learning today.'}
          </p>
        </div>

        <div className="auth-toggle flex mb-6">
          <button 
            type="button"
            className={`auth-tab ${isLogin ? 'active' : ''}`} 
            onClick={() => { setIsLogin(true); setError(''); }}
          >
            Login
          </button>
          <button 
            type="button"
            className={`auth-tab ${!isLogin ? 'active' : ''}`} 
            onClick={() => { setIsLogin(false); setError(''); }}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="p-3 mb-4 text-sm text-red-800 rounded-lg text-center" style={{backgroundColor: '#fee2e2'}}>
            {error}
          </div>
        )}

        <form className="auth-form flex-col gap-1" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="flex gap-2 mb-2 name-fields">
              <div className="form-group mb-0" style={{flex: 1}}>
                <label className="form-label">First Name</label>
                <input type="text" name="firstName" className="form-input" placeholder="John" required onChange={handleInputChange} />
              </div>
              <div className="form-group mb-0" style={{flex: 1}}>
                <label className="form-label">Last Name</label>
                <input type="text" name="lastName" className="form-input" placeholder="Doe" required onChange={handleInputChange} />
              </div>
            </div>
          )}
          
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input" placeholder="john@example.com" required onChange={handleInputChange} />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" placeholder="••••••••" required minLength={6} onChange={handleInputChange} />
          </div>
          
          <button type="submit" className="btn btn-primary w-full mt-2" disabled={loading}>
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Create Account')}
          </button>
        </form>
        
        {isLogin && (
          <div className="text-center mt-4 pt-4 border-top text-sm">
            <a href="#" className="text-primary font-medium hover-underline">Forgot your password?</a>
          </div>
        )}
      </div>
    </div>
  );
}
