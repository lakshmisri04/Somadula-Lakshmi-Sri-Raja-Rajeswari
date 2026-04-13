import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import './AuthPage.css';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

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
            className={`auth-tab ${isLogin ? 'active' : ''}`} 
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            className={`auth-tab ${!isLogin ? 'active' : ''}`} 
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <form className="auth-form flex-col gap-1">
          {!isLogin && (
            <div className="flex gap-2 mb-2 name-fields">
              <div className="form-group mb-0" style={{flex: 1}}>
                <label className="form-label">First Name</label>
                <input type="text" className="form-input" placeholder="John" required />
              </div>
              <div className="form-group mb-0" style={{flex: 1}}>
                <label className="form-label">Last Name</label>
                <input type="text" className="form-input" placeholder="Doe" required />
              </div>
            </div>
          )}
          
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="john@example.com" required />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" placeholder="••••••••" required />
          </div>
          
          <button type="submit" className="btn btn-primary w-full mt-2">
            {isLogin ? 'Login' : 'Create Account'}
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
