import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { getEvents, getMyRsvps, rsvpEvent, cancelRsvp } from '../api';
import { useAuth } from '../AuthContext';
import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';
import ServerLoader from '../components/ServerLoader';

const categories = ['All', 'Tech', 'Cultural', 'Sports'];

/**
 * Staggered 2D list entrance settings.
 * Tweak `staggerChildren` or `duration` to adjust pacing.
 */
const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: 'easeOut' },
  },
};

function HeroSideCard({ user, rsvpCount }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleQuickLogin(e) {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  if (user) {
    return (
      <aside className='dark-card'>
        <span className='pill-label'>Campus Highlights</span>
        <h2 style={{ fontSize: '1.6rem', marginBottom: 10 }}>
          Welcome, <span className='amber-word'>{user.name}</span>
        </h2>
        <p className='muted' style={{ marginBottom: 20 }}>
          You currently have <strong style={{ color: 'var(--accent-amber)' }}>{rsvpCount}</strong> active{' '}
          {rsvpCount === 1 ? 'RSVP' : 'RSVPs'}. Explore upcoming events below or check your placement odds.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <Link to='/predict' className='btn btn-primary'>
            Open Predictor
          </Link>
          {user.role === 'admin' && (
            <Link to='/create' className='btn btn-outline'>
              Create Event
            </Link>
          )}
        </div>
      </aside>
    );
  }

  return (
    <aside className='dark-card'>
      <div style={{ textAlign: 'center' }}>
        <span className='pill-label'>Login Here</span>
      </div>
      <form className='form' onSubmit={handleQuickLogin}>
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
          <input
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder='Enter Password Here'
            autoComplete='current-password'
          />
        </label>
        {error && <p role='alert' className='error-text'>{error}</p>}
        <button type='submit' className='btn btn-primary' disabled={saving}>
          {saving ? 'Logging in...' : 'Login'}
        </button>
        <p className='form-footer'>
          Don&apos;t have an account? <Link to='/register'>Sign Up Here</Link>
        </p>
      </form>
    </aside>
  );
}

export default function Home() {
  const { user } = useAuth();
  const prefersReducedMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('q') || '';

  const [events, setEvents] = useState([]);
  const [myIds, setMyIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');

  function setSearch(value) {
    if (value) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  }

  async function fetchEventsAndRsvps() {
    try {
      const eventList = await getEvents();
      setEvents(eventList);
      if (user) {
        const mine = await getMyRsvps();
        setMyIds(mine.map((e) => e.id));
      } else {
        setMyIds([]);
      }
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function loadData() {
    setLoading(true);
    setError('');
    fetchEventsAndRsvps();
  }

  useEffect(() => {
    let active = true;
    getEvents()
      .then(async (eventList) => {
        if (!active) return;
        setEvents(eventList);
        if (user) {
          const mine = await getMyRsvps();
          if (active) setMyIds(mine.map((e) => e.id));
        } else {
          setMyIds([]);
        }
        if (active) setError('');
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  async function toggleRegister(id) {
    try {
      if (myIds.includes(id)) {
        await cancelRsvp(id);
      } else {
        await rsvpEvent(id);
      }
      await fetchEventsAndRsvps();
    } catch (err) {
      alert(err.message);
    }
  }

  const filtered = events.filter(
    (e) =>
      e.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || e.category === category)
  );

  return (
    <main className='container'>
      <section className='hero'>
        <div className='hero-copy'>
          <h1>
            Campus Events &amp;{' '}
            <span className='amber-word'>Community</span>{' '}
            Hub
          </h1>
          <p>
            Discover evening tech talks, cultural showcases, and campus tournaments.
            Reserve your spot in one click and explore career insights.
          </p>
          <div className='hero-actions'>
            <a href='#events-section' className='btn btn-primary'>
              Explore Events
            </a>
            <Link to='/predict' className='btn btn-outline'>
              Placement Predictor
            </Link>
          </div>
        </div>

        <HeroSideCard user={user} rsvpCount={myIds.length} />
      </section>

      <section className='stats' aria-label='Event statistics'>
        <StatCard label='Total Events' value={events.length} />
        <StatCard label='Showing Now' value={filtered.length} />
        <StatCard label='My RSVPs' value={myIds.length} />
      </section>

      <section id='events-section' className='controls'>
        <input
          type='text'
          className='search-input'
          placeholder='Filter events by title...'
          aria-label='Filter events by title'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className='filter-pills' role='group' aria-label='Filter by category'>
          {categories.map((cat) => (
            <button
              key={cat}
              type='button'
              className={category === cat ? 'pill active' : 'pill'}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {loading ? (
        <ServerLoader />
      ) : error ? (
        <section className='state-card' role='alert'>
          <span className='pill-label'>Connection Issue</span>
          <h2 style={{ marginBottom: 10 }}>Could not load events</h2>
          <p className='muted' style={{ marginBottom: 22 }}>
            {error}. The server may still be waking up.
          </p>
          <button type='button' className='btn btn-primary' onClick={loadData}>
            Retry
          </button>
        </section>
      ) : filtered.length === 0 ? (
        <section className='state-card'>
          <span className='pill-label'>No Results</span>
          <h2 style={{ marginBottom: 10 }}>No matching events found</h2>
          <p className='muted' style={{ marginBottom: 22 }}>
            Try clearing your search or selecting another category.
          </p>
          <button
            type='button'
            className='btn btn-outline'
            onClick={() => {
              setSearch('');
              setCategory('All');
            }}
          >
            Reset Filters
          </button>
        </section>
      ) : (
        <motion.section
          className='grid'
          variants={gridVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate='visible'
          aria-label='Campus events'
        >
          {filtered.map((event) => (
            <motion.div key={event.id} variants={cardVariants}>
              <EventCard
                event={event}
                isRegistered={myIds.includes(event.id)}
                onToggle={user ? toggleRegister : null}
              />
            </motion.div>
          ))}
        </motion.section>
      )}
    </main>
  );
}
