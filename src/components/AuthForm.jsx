
import { useState } from 'react';

export default function AuthForm({ label, fields, onSuccess }) {
  const [values, setValues] = useState({});
  const [captcha, setCaptcha] = useState('A7K9P');
  const [captchaInput, setCaptchaInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

    setCaptcha(
      Array.from(
        { length: 5 },
        () => chars[Math.floor(Math.random() * chars.length)]
      ).join('')
    );

    setCaptchaInput('');
  };

  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value
    });

    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    for (const [name] of fields) {
      if (!values[name]?.trim()) {
        setError('Please complete all required fields.');
        return;
      }
    }

    if (label === 'Sign Up') {
      const today = new Date().toISOString().slice(0, 10);

      if (values.dob > today) {
        setError('Date of birth cannot be in the future.');
        return;
      }

      if (!/^[0-9]{10}$/.test(values.phone)) {
        setError('Enter a valid 10-digit phone number.');
        return;
      }

      if (values.password.length < 8) {
        setError('Password must contain at least 8 characters.');
        return;
      }

      if (values.password !== values.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    if (captchaInput.trim().toUpperCase() !== captcha) {
      setError('Incorrect CAPTCHA. Please try again.');
      generateCaptcha();
      return;
    }

    setLoading(true);

    try {
      const users = JSON.parse(
        localStorage.getItem('spadedaps_users') || '[]'
      );

      if (label === 'Sign Up') {
        const email = values.email.trim().toLowerCase();

        const exists = users.some(
          user => user.email.toLowerCase() === email
        );

        if (exists) {
          setError('Email already registered. Please login.');
          return;
        }

        const phoneExists = users.some(
          user => user.phone === values.phone
        );

        if (phoneExists) {
          setError('Phone number already registered.');
          return;
        }

        const newUser = {
          name: values.name.trim(),
          dob: values.dob,
          phone: values.phone,
          email,
          password: values.password
        };

        users.push(newUser);

        localStorage.setItem(
          'spadedaps_users',
          JSON.stringify(users)
        );

        setSuccess('Account created! Please login.');

        setTimeout(() => {
          onSuccess?.();
        }, 1000);

      } else {
        const user = users.find(
          u =>
            u.phone === values.phone.trim() &&
            u.name.toLowerCase() === values.name.trim().toLowerCase()
        );

        if (!user) {
          setError('Account not found. Please sign up first.');
          return;
        }

        if (user.password !== values.password) {
          setError('Incorrect password.');
          return;
        }

        const loggedInUser = {
          name: user.name,
          email: user.email,
          phone: user.phone
        };

        localStorage.setItem(
          'spadedaps_current_user',
          JSON.stringify(loggedInUser)
        );

        setSuccess('Login successful!');

        setTimeout(() => {
          onSuccess?.(loggedInUser);
        }, 500);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {fields.map(([name, type, placeholder]) => (
        <div className="auth-field" key={name}>
          <label htmlFor={`auth-${name}`}>{placeholder}</label>

          <div className="password-wrapper">
            <input
              id={`auth-${name}`}
              name={name}
              type={
                type === 'password' && showPassword
                  ? 'text'
                  : type
              }
              placeholder={type === 'date' ? undefined : placeholder}
              value={values[name] || ''}
              onChange={handleChange}
              required
              max={type === 'date' ? new Date().toISOString().slice(0, 10) : undefined}
              autoComplete={
                name === 'password'
                  ? label === 'Login' ? 'current-password' : 'new-password'
                  : name === 'confirmPassword'
                    ? 'new-password'
                    : name === 'email'
                      ? 'email'
                      : name === 'phone'
                        ? 'tel'
                        : name === 'name'
                          ? 'name'
                          : 'off'
              }
            />

            {type === 'password' && (
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            )}
          </div>
        </div>
      ))}

      <div className="captcha-container">
        <label>Security Verification</label>

        <div className="captcha-box">
          <span className="captcha-code">{captcha}</span>

          <button
            type="button"
            className="captcha-refresh"
            onClick={generateCaptcha}
          >
            ↻
          </button>
        </div>

        <input
          type="text"
          placeholder="Enter CAPTCHA"
          value={captchaInput}
          onChange={e => setCaptchaInput(e.target.value)}
          required
        />
      </div>

      {error && <p className="auth-error">{error}</p>}
      {success && <p className="auth-success">{success}</p>}

      <button
        type="submit"
        className="auth-main-btn"
        disabled={loading}
      >
        {loading ? 'PLEASE WAIT...' : label === 'Login' ? 'LOGIN' : 'CREATE ACCOUNT'}
      </button>
    </form>
  );
}
