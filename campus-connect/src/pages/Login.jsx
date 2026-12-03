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
      <section className='dark-card auth-center'>
        <div style={{ textAlign: 'center' }}>
          <span className='pill-label'>Login Here</span>
        </div>

        <h1 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: 8 }}>
          Welcome <span className='amber-word'>Back</span>
        </h1>
        <p className='muted' style={{ textAlign: 'center', marginBottom: 24 }}>
          Sign in to manage your campus event RSVPs.
        </p>

        <form className='form' onSubmit={handleSubmit}>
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
            Password
            <div className='input-wrap'>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Enter Password Here'
                autoComplete='current-password'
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

          {error && <p role='alert' className='error-box'>{error}</p>}

          <button type='submit' className='btn btn-primary' disabled={saving}>
            {saving ? 'Logging in...' : 'Login'}
          </button>

          <p className='form-footer'>
            Don&apos;t have an account? <Link to='/register'>Sign Up Here</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
