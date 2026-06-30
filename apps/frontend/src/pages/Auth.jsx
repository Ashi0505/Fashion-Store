import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // In demo mode, we just simulate login and redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="pt-32 pb-section-gap min-h-screen flex items-center justify-center px-margin-desktop bg-surface">
      <div className="w-full max-w-md bg-surface-container-lowest p-8 md:p-12 shadow-sm border border-outline-variant/30 rounded-lg">
        <div className="text-center mb-10">
          <h1 className="font-display-lg text-headline-lg tracking-tighter text-primary mb-2">STYLESPHERE</h1>
          <p className="font-body-md text-on-surface-variant">
            {isLogin ? 'Sign in to access your account' : 'Create an account for exclusive access'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="relative floating-label-input">
              <input 
                required 
                id="name" 
                type="text" 
                placeholder=" "
                className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer"
              />
              <label htmlFor="name" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">
                FULL NAME
              </label>
            </div>
          )}

          <div className="relative floating-label-input">
            <input 
              required 
              id="email" 
              type="email" 
              placeholder=" "
              className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer"
            />
            <label htmlFor="email" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">
              EMAIL ADDRESS
            </label>
          </div>

          <div className="relative floating-label-input">
            <input 
              required 
              id="password" 
              type="password" 
              placeholder=" "
              className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors peer"
            />
            <label htmlFor="password" className="absolute left-0 top-3 text-on-surface-variant pointer-events-none transition-all duration-200 transform origin-left font-label-caps text-label-caps">
              PASSWORD
            </label>
          </div>

          <button 
            type="submit" 
            className="w-full bg-primary text-white font-label-caps text-label-caps tracking-widest py-4 mt-8 hover:bg-on-surface-variant transition-colors"
          >
            {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="font-label-caps text-label-caps tracking-widest text-on-surface underline hover:text-primary transition-colors"
          >
            {isLogin ? 'Need an account? Register' : 'Already have an account? Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
