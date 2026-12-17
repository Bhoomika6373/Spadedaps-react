
import { useState } from 'react';
import AuthForm from './AuthForm.jsx';

export default function AuthGate({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('spadedaps_current_user'));
    } catch {
      return null;
    }
  });

  const [mode, setMode] = useState('welcome');

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('spadedaps_current_user');
    setUser(null);
    setMode('welcome');
  };

  if (user) {
    return children({
      user,
      logout: handleLogout
    });
  }

  return (
    <main className="auth-screen">
      <div className="auth-brand">
        <h1>SpadedapS</h1>
        <p>YOUR STYLE. YOUR CHOICE.</p>
      </div>

      <div className="auth-card">
        {mode === 'welcome' && (
          <div className="welcome-panel">
            <span className="auth-eyebrow">WELCOME TO SPADEDAPS</span>
            <h2>Discover something special.</h2>
            <p>
              Sign in to your account or create one to
              explore our collection.
            </p>

            <button
              className="auth-main-btn"
              onClick={() => setMode('login')}
            >
              LOGIN
            </button>

            <button
              className="auth-secondary-btn"
              onClick={() => setMode('signup')}
            >
              CREATE AN ACCOUNT
            </button>
          </div>
        )}

        {mode === 'login' && (
          <>
            <button className="auth-back" onClick={() => setMode('welcome')}>
              ← Back
            </button>

            <h2>Welcome Back</h2>
            <p className="auth-description">
              Login to continue shopping.
            </p>

            <AuthForm
              label="Login"
              onSuccess={handleLogin}
              fields={[
                ['name', 'text', 'Full Name'],
                ['phone', 'tel', 'Phone Number'],
                ['password', 'password', 'Password']
              ]}
            />

            <p className="auth-switch">
              New here?{' '}
              <button onClick={() => setMode('signup')}>
                Create Account
              </button>
            </p>
          </>
        )}

        {mode === 'signup' && (
          <>
            <button className="auth-back" onClick={() => setMode('welcome')}>
              ← Back
            </button>

            <h2>Create Account</h2>
            <p className="auth-description">
              Join SpadedapS and start exploring.
            </p>

            <AuthForm
              label="Sign Up"
              onSuccess={() => setMode('login')}
              fields={[
                ['name', 'text', 'Full Name'],
                ['dob', 'date', 'Date of Birth'],
                ['phone', 'tel', 'Phone Number'],
                ['email', 'email', 'Email Address'],
                ['password', 'password', 'Create Password'],
                ['confirmPassword', 'password', 'Confirm Password']
              ]}
            />

            <p className="auth-switch">
              Already have an account?{' '}
              <button onClick={() => setMode('login')}>
                Login
              </button>
            </p>
          </>
        )}
      </div>

      <p className="auth-footer">
        © 2026 SpadedapS. All rights reserved.
      </p>
    </main>
  );
}
