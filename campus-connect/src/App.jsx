import { lazy, Suspense } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import ProtectedRoute from './components/ProtectedRoute';
import PageTransition from './components/PageTransition';
import Predict from './pages/Predict';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ServerLoader from './components/ServerLoader';

// These pages are downloaded only when the user visits them
const EventDetails = lazy(() => import('./pages/EventDetails'));
const CreateEvent = lazy(() => import('./pages/CreateEvent'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

function NotFoundPage() {
  return (
    <main className='container'>
      <div className='state-card'>
        <span className='pill-label'>404 Error</span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: 12 }}>
          Page <span className='amber-word'>Not Found</span>
        </h1>
        <p className='muted' style={{ marginBottom: 24 }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to='/' className='btn btn-primary'>
          Return Home
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className='app-shell'>
      <div className='night-bg' aria-hidden='true' />
      <Navbar />

      <div className='app-main-wrap'>
        <Suspense
          fallback={
            <main className='container'>
              <ServerLoader message='Loading page, please wait...' />
            </main>
          }
        >
          <AnimatePresence mode='wait'>
            <Routes location={location} key={location.pathname}>
              <Route path='/' element={<PageTransition><Home /></PageTransition>} />
              <Route path='/events/:id' element={<PageTransition><EventDetails /></PageTransition>} />
              <Route
                path='/create'
                element={
                  <ProtectedRoute role='admin'>
                    <PageTransition><CreateEvent /></PageTransition>
                  </ProtectedRoute>
                }
              />
              <Route path='/login' element={<PageTransition><Login /></PageTransition>} />
              <Route path='/register' element={<PageTransition><Register /></PageTransition>} />
              <Route path='/predict' element={<PageTransition><Predict /></PageTransition>} />
              <Route path='*' element={<PageTransition><NotFoundPage /></PageTransition>} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </div>

      <Footer />
    </div>
  );
}
