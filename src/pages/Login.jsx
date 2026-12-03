import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <main className='container fade-in'>
      <div className='auth-wrap'>
        <div className='auth-header'>
          <h1>Welcome back</h1>
          <p className='muted'>Sign in to your CampusConnect account</p>
        </div>

        <form className='form-card' onSubmit={handleSubmit}>
          <label className='field-label'>Email
            <div className='input-wrap'>
              <Mail size={16} className='input-icon' />
              <input
                className='input-control with-icon'
                type='email'
                placeholder='you@college.edu'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </label>

          <label className='field-label'>Password
            <div className='input-wrap'>
              <Lock size={16} className='input-icon' />
              <input
                className='input-control with-icon with-toggle'
                type={showPassword ? 'text' : 'password'}
                placeholder='Enter your password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type='button'
                className='eye-toggle'
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          {error && (
            <div role='alert' className='error-banner'>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button type='submit' className='btn btn-primary btn-full' disabled={saving}>
            <LogIn size={16} />
            {saving ? 'Logging in...' : 'Login'}
          </button>

          <p className='muted' style={{ textAlign: 'center', margin: 0 }}>
            New here? <Link to='/register'>Create an account</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
