import { useState } from 'react';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-form-panel">
            <h2>{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
            <p className="auth-subtitle">
              {isLogin 
                ? 'Sign in to access your orders, saved items, and personalized recommendations.' 
                : 'Join Farm & Future for a seamless shopping experience and exclusive offers.'}
            </p>

            <form className="auth-form" onSubmit={(e) => { e.preventDefault(); alert(isLogin ? "Logged in!" : "Account created!"); }}>
              {!isLogin && (
                <div className="form-group-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" required placeholder="John" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" required placeholder="Doe" />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>Email Address</label>
                <input type="email" required placeholder="john@example.com" />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input type="password" required placeholder="••••••••" />
              </div>

              <button type="submit" className="btn btn-primary auth-submit-btn">
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="auth-switch">
              <p>
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button type="button" className="switch-btn" onClick={() => setIsLogin(!isLogin)}>
                  {isLogin ? 'Sign Up' : 'Log In'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
