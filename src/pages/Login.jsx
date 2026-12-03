import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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
    <main className='container'>
      <div className='form-wrap'>
        <h1>Login</h1>
        <p className='muted'>Sign in to RSVP and manage your events</p>
        <form className='form' onSubmit={handleSubmit}>
          <label>Email
            <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>Password
            <div className='password-field'>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type='button'
                className='password-toggle'
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>
          {error && <p role='alert' className='error'>{error}</p>}
          <button type='submit' disabled={saving}>{saving ? 'Logging in...' : 'Login'}</button>
          <p className='muted'>New here? <Link to='/register'>Create an account</Link></p>
        </form>
      </div>
    </main>
  );
}
