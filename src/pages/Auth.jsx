import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signInWithEmail, signUpWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await signInWithEmail(email, password);
        if (error) throw error;
        navigate(from, { replace: true });
      } else {
        const { error } = await signUpWithEmail(email, password);
        if (error) throw error;
        alert('Account created! Please check your email for the confirmation link.');
      }
    } catch (err) {
      setError(err.message || 'An error occurred during authentication');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const { error } = await signInWithGoogle();
      if (error) throw error;
    } catch (err) {
      setError(err.message || 'Error signing in with Google');
    }
  };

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

            {error && <div className="auth-error" style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

            <form className="auth-form" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" required placeholder="First Name" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" required placeholder="Last Name" />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  required 
                  placeholder="Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary auth-submit-btn" disabled={loading}>
                {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
              </button>
            </form>

            <div className="auth-divider" style={{ margin: '1.5rem 0', textAlign: 'center', color: '#666', fontWeight: 'bold' }}>OR</div>

            <button type="button" className="btn google-auth-btn" onClick={handleGoogleSignIn} style={{ width: '100%', padding: '0.75rem', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: 'white', cursor: 'pointer', fontWeight: 'bold', marginBottom: '1.5rem' }}>
              Continue with Google
            </button>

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
