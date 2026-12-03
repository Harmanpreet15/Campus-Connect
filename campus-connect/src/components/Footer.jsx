import { Link } from 'react-router-dom';

/**
 * Footer
 * Dark moody footer matching the navbar and cards.
 */
export default function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-inner'>
        <Link to='/' className='nav-brand' style={{ fontSize: '1.2rem' }}>
          CampusConnect
        </Link>

        <nav className='footer-links' aria-label='Footer navigation'>
          <Link to='/'>Home</Link>
          <Link to='/predict'>Predict</Link>
          <Link to='/login'>Login</Link>
          <Link to='/register'>Register</Link>
        </nav>

        <p className='muted' style={{ margin: 0, fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} CampusConnect
        </p>
      </div>
    </footer>
  );
}
