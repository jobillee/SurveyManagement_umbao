import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signIn, signUp } from '../lib/supabase';

export default function LandingPage() {
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ 
    fullName: '', 
    email: '', 
    password: '', 
    confirmPassword: '',
    role: 'student' 
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const { data, error } = await signIn(loginData.email, loginData.password);
      
      if (error) {
        setError(error.message);
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    if (signupData.password !== signupData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }
    
    try {
      const { data, error } = await signUp(
        signupData.email, 
        signupData.password, 
        signupData.fullName,
        signupData.role
      );
      
      if (error) {
        setError(error.message);
      } else {
        // Auto login after signup or show confirmation
        setShowSignup(false);
        setShowLogin(true);
        setError('');
        alert('Account created! Please log in.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const switchToSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  const switchToLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  return (
    <div 
      className="w-full min-h-screen flex flex-col" 
      style={{ 
        backgroundColor: '#FFFFFF', 
        overflow: 'auto',
        margin: 0,
        padding: 0
      }}
    >
      {/* Header */}
      <header 
        className="w-full py-3 md:py-4 px-4 md:px-6 flex items-center justify-between" 
        style={{ backgroundColor: '#1A1F36', flexShrink: 0 }}
      >
        <div className="flex items-center">
          <div className="w-20 h-20 md:w-12 md:h-12 flex items-center justify-center">
            <img src="logo.png" alt="Logo" className="object-contain w-full h-full" />
          </div>
          <span 
            className="ml-2 md:ml-3 text-lg md:text-xl font-bold" 
            style={{ color: '#FFFFFF', fontFamily: 'Open Sans, sans-serif' }}
          >
            Survey Management
          </span>
        </div>

        <div className="flex gap-2 md:gap-3">
          <button 
            onClick={() => setShowLogin(true)}
            className="px-3 py-1.5 md:px-6 md:py-2 text-sm md:text-base rounded-lg border-2 transition-all hover:bg-opacity-10"
            style={{ 
              fontFamily: 'Open Sans, sans-serif',
              borderColor: '#FFFFFF',
              color: '#FFFFFF',
              backgroundColor: 'transparent'
            }}
          >
            Log In
          </button>
          <button 
            onClick={() => setShowSignup(true)}
            className="px-3 py-1.5 md:px-6 md:py-2 text-sm md:text-base rounded-lg transition-all hover:opacity-90"
            style={{ 
              fontFamily: 'Open Sans, sans-serif',
              backgroundColor: '#5EE6C5',
              color: '#1A1F36'
            }}
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main 
        className="flex-1 flex flex-col items-center justify-center px-4 md:px-6 py-8 md:py-0" 
        style={{ minHeight: 'calc(100vh - 64px)' }}
      >
        <div className="mb-6 md:mb-8">
          <div className="w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            <img src="logo.png" alt="Logo" className="object-contain w-48 h-48 md:w-64 md:h-64" />
          </div>
        </div>

        <p 
          className="text-lg md:text-xl lg:text-2xl text-center max-w-2xl leading-relaxed px-4"
          style={{ 
            fontFamily: 'Quicksand',
            color: '#1A1F36'
          }}
        >
         Welcome to InsightHub where every response tells a story; every insight drives better decisions.
        </p>
      </main>

      {/* Login Modal */}
      {showLogin && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ 
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 50
          }}
          onClick={() => setShowLogin(false)}
        >
          <div 
            className="w-full max-w-md p-6 md:p-8 rounded-2xl shadow-2xl"
            style={{ backgroundColor: '#FFFFFF' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 
              className="text-2xl md:text-3xl font-bold mb-6 text-center"
              style={{ fontFamily: 'Open Sans, sans-serif', color: '#1A1F36' }}
            >
              Log In
            </h2>

            <h4 
              className="text-2l md:text-3l mb-6 text-center"
              style={{ fontFamily: 'Quicksand', color: '#1A1F36' }}
            >
              Welcome back! We’re glad to see you again—let’s continue turning feedback into insights.
            </h4>
            
            <div className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label 
                  className="block mb-2 text-sm font-medium"
                  style={{ color: '#1A1F36', fontFamily: 'Open Sans, sans-serif' }}
                >
                  Email
                </label>
                <input
                  type="email"
                  placeholder="input your email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-teal-500"
                  style={{ 
                    fontFamily: 'Open Sans, sans-serif',
                    borderColor: '#A7B0C2',
                    backgroundColor: '#fff'
                  }}
                />
              </div>
              
              <div>
                <label 
                  className="block mb-2 text-sm font-medium"
                  style={{ color: '#1A1F36', fontFamily: 'Open Sans, sans-serif' }}
                >
                  Password
                </label>
                <input
                  type="password"
                  placeholder="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-teal-500"
                  style={{ 
                    fontFamily: 'Open Sans, sans-serif',
                    borderColor: '#A7B0C2',
                    backgroundColor: '#fff'
                  }}
                />
              </div>

              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full py-3 rounded-lg font-semibold transition-all hover:opacity-90 mt-6 disabled:opacity-50"
                style={{ 
                  fontFamily: 'Open Sans, sans-serif',
                  backgroundColor: '#1A1F36',
                  color: '#FFFFFF'
                }}
              >
                {loading ? 'Logging in...' : 'Log In'}
              </button>

              <p className="text-center text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <span style={{ color: '#1A1F36' }}>Don't have an account? </span>
                <button
                  onClick={switchToSignup}
                  className="font-semibold hover:underline"
                  style={{ color: '#5EE6C5' }}
                >
                  Sign Up
                </button>
              </p>
            </div>

            <button
              onClick={() => setShowLogin(false)}
              className="w-full mt-4 py-2 text-sm transition-all hover:opacity-70"
              style={{ 
                fontFamily: 'Open Sans, sans-serif',
                color: '#1A1F36'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {showSignup && (
        <div 
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{ 
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 50
          }}
          onClick={() => setShowSignup(false)}
        >
          <div 
            className="w-full max-w-md p-6 md:p-8 rounded-2xl shadow-2xl"
            style={{ backgroundColor: '#FFFFFF' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 
              className="text-2xl md:text-3xl font-bold mb-6 text-center"
              style={{ fontFamily: 'Open Sans, san-serif', color: '#1A1F36' }}
            >
              Sign Up
            </h2>

            <h4 
              className="text-2l md:text-3l mb-6 text-center"
              style={{ fontFamily: 'Quicksand', color: '#1A1F36' }}
            >
              Welcome to InsightHub! Start gathering feedback and turning responses into actionable insights today.
            </h4>
            
            <div className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label 
                  className="block mb-2 text-sm font-medium"
                  style={{ color: '#1A1F36', fontFamily: 'Open Sans, sans-serif' }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Input your fullname"
                  value={signupData.fullName}
                  onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-teal-500"
                  style={{ 
                    fontFamily: 'Open Sans, sans-serif',
                    borderColor: '#A7B0C2',
                    backgroundColor: '#fff'
                  }}
                />
              </div>

              <div>
                <label 
                  className="block mb-2 text-sm font-medium"
                  style={{ color: '#1A1F36', fontFamily: 'Open Sans, sans-serif' }}
                >
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Input your email"
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-teal-500"
                  style={{ 
                    fontFamily: 'Open Sans, sans-serif',
                    borderColor: '#A7B0C2',
                    backgroundColor: '#fff'
                  }}
                />
              </div>
              
              <div>
                <label 
                  className="block mb-2 text-sm font-medium"
                  style={{ color: '#1A1F36', fontFamily: 'Open Sans, sans-serif' }}
                >
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Input your password"
                  value={signupData.password}
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-teal-500"
                  style={{ 
                    fontFamily: 'Open Sans, sans-serif',
                    borderColor: '#A7B0C2',
                    backgroundColor: '#fff'
                  }}
                />
              </div>

              <div>
                <label 
                  className="block mb-2 text-sm font-medium"
                  style={{ color: '#1A1F36', fontFamily: 'Open Sans, sans-serif' }}
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm password"
                  value={signupData.confirmPassword}
                  onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-teal-500"
                  style={{ 
                    fontFamily: 'Open Sans, sans-serif',
                    borderColor: '#A7B0C2',
                    backgroundColor: '#fff'
                  }}
                />
              </div>

              <div>
                <label 
                  className="block mb-2 text-sm font-medium"
                  style={{ color: '#1A1F36', fontFamily: 'Open Sans, sans-serif' }}
                >
                  Role
                </label>
                <select
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:border-teal-500"
                  style={{ 
                    fontFamily: 'Open Sans, sans-serif',
                    borderColor: '#A7B0C2',
                    backgroundColor: '#fff',
                    color: '#1A1F36'
                  }}
                  value={signupData.role}
                  onChange={(e) => setSignupData({ ...signupData, role: e.target.value })}
                >
                  <option value="student">Student</option>
                  <option value="staff">Teacher/Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <button
                onClick={handleSignup}
                disabled={loading}
                className="w-full py-3 rounded-lg font-semibold transition-all hover:opacity-90 mt-6 disabled:opacity-50"
                style={{ 
                  fontFamily: 'Open Sans, sans-serif',
                  backgroundColor: '#1A1F36',
                  color: '#FFFFFF'
                }}
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>

              <p className="text-center text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <span style={{ color: '#1A1F36' }}>Already have an account? </span>
                <button
                  onClick={switchToLogin}
                  className="font-semibold hover:underline"
                  style={{ color: '#5EE6C5' }}
                >
                  Login
                </button>
              </p>
            </div>

            <button
              onClick={() => setShowSignup(false)}
              className="w-full mt-4 py-2 text-sm transition-all hover:opacity-70"
              style={{ 
                fontFamily: 'Open Sans, sans-serif',
                color: '#1A1F36'
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}