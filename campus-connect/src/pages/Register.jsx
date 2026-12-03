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

  const shortPassword = password.length > 0 && password.length < 8;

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
      <section className='dark-card auth-center'>
        <div style={{ textAlign: 'center' }}>
          <span className='pill-label'>Sign Up Here</span>
        </div>

        <h1 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: 8 }}>
          Create <span className='amber-word'>Account</span>
        </h1>
        <p className='muted' style={{ textAlign: 'center', marginBottom: 24 }}>
          Register to RSVP to campus events and explore insights.
        </p>

        <form className='form' onSubmit={handleSubmit}>
          <label>
            Full Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Enter Your Name'
              autoComplete='name'
            />
          </label>

          <label>
            Email
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Enter Email Here'
              autoComplete='email'
            />
          </label>

          <label>
            Password (at least 8 characters)
            <div className='input-wrap'>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Minimum 8 characters'
                autoComplete='new-password'
                style={{ paddingRight: 60 }}
              />
              <button
                type='button'
                className='password-toggle'
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          {shortPassword && (
            <p className='error-text'>Password must be at least 8 characters.</p>
          )}

          {error && <p role='alert' className='error-box'>{error}</p>}

          <button type='submit' className='btn btn-primary' disabled={saving}>
            {saving ? 'Creating...' : 'Sign Up'}
          </button>

          <p className='form-footer'>
            Already have an account? <Link to='/login'>Login Here</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
