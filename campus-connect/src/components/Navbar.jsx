import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useAuth } from '../AuthContext';

/**
 * Navbar
 * Sticky dark navbar with bold amber logo, centered white bold links,
 * right-side search input + amber button, and mobile slide-down menu.
 */
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/?q=${encodeURIComponent(trimmed)}#events-section` : '/#events-section');
    setMobileOpen(false);
  }

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className='nav-wrap'>
      <nav className='nav' aria-label='Main navigation'>
        <Link to='/' className='nav-brand' onClick={closeMobile}>
          CampusConnect
        </Link>

        <div className='nav-links'>
          <NavLink to='/' end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
          <a href='/#events-section' className='nav-link'>
            Events
          </a>
          <NavLink to='/predict' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Predict
          </NavLink>
          {user && user.role === 'admin' && (
            <NavLink to='/create' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              Create
            </NavLink>
          )}
        </div>

        <div className='nav-right'>
          <form className='nav-search' onSubmit={handleSearch} role='search'>
            <input
              type='text'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search events...'
              aria-label='Search events'
            />
            <button type='submit'>Search</button>
          </form>

          <div className='nav-user'>
            {user ? (
              <>
                <span className='user-pill'>
                  <span>{user.name}</span>
                  <span className='user-role'>{user.role}</span>
                </span>
                <button type='button' className='link-button' onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <Link to='/login' className='btn btn-outline' style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
                Login
              </Link>
            )}
          </div>
        </div>

        <button
          type='button'
          className='nav-mobile-btn'
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className='mobile-drawer'
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className='mobile-drawer-inner'>
              <form className='nav-search' onSubmit={handleSearch} role='search'>
                <input
                  type='text'
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder='Search events...'
                  aria-label='Search events'
                  style={{ flex: 1 }}
                />
                <button type='submit'>Search</button>
              </form>

              <NavLink to='/' end onClick={closeMobile} className='nav-link'>
                Home
              </NavLink>
              <a href='/#events-section' onClick={closeMobile} className='nav-link'>
                Events
              </a>
              <NavLink to='/predict' onClick={closeMobile} className='nav-link'>
                Predict
              </NavLink>
              {user && user.role === 'admin' && (
                <NavLink to='/create' onClick={closeMobile} className='nav-link'>
                  Create Event
                </NavLink>
              )}

              {user ? (
                <button
                  type='button'
                  className='btn btn-outline'
                  onClick={() => {
                    logout();
                    closeMobile();
                  }}
                >
                  Logout ({user.name})
                </button>
              ) : (
                <Link to='/login' className='btn btn-primary' onClick={closeMobile}>
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
