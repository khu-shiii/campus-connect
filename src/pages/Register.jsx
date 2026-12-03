import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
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
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <main className='container'>
      <div className='form-wrap'>
        <h1>Create account</h1>
        <p className='muted'>Join CampusConnect to RSVP to campus events</p>
        <form className='form' onSubmit={handleSubmit}>
          <label>Name
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>Email
            <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>Password (at least 8 characters)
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
          <button type='submit' disabled={saving}>{saving ? 'Creating...' : 'Register'}</button>
          <p className='muted'>Already have an account? <Link to='/login'>Login</Link></p>
        </form>
      </div>
    </main>
  );
}
