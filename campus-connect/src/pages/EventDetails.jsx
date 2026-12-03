import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getEvent, deleteEvent } from '../api';
import { useAuth } from '../AuthContext';
import ServerLoader from '../components/ServerLoader';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getEvent(id)
      .then((data) => {
        if (!active) return;
        setEvent(data);
        setError('');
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
  }, [id]);

  function handleRetry() {
    setLoading(true);
    setError('');
    getEvent(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  async function handleDelete() {
    try {
      await deleteEvent(id);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <main className='container'>
        <Link to='/' className='back-link'>
          &larr; Back to events
        </Link>
        <ServerLoader />
      </main>
    );
  }

  if (error) {
    return (
      <main className='container'>
        <Link to='/' className='back-link'>
          &larr; Back to events
        </Link>
        <section className='state-card' role='alert'>
          <span className='pill-label'>Connection Issue</span>
          <h2 style={{ marginBottom: 10 }}>Could not load event</h2>
          <p className='muted' style={{ marginBottom: 22 }}>
            {error}. The server may still be waking up.
          </p>
          <button type='button' className='btn btn-primary' onClick={handleRetry}>
            Retry
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className='container'>
      <Link to='/' className='back-link'>
        &larr; Back to events
      </Link>
      <article className='dark-card' style={{ maxWidth: 760 }}>
        <div style={{ marginBottom: 14 }}>
          <span className='amber-badge'>{event.category}</span>
        </div>
        <h1 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.6rem)', marginBottom: 8 }}>
          {event.title}
        </h1>
        <p className='muted'>Organised by {event.club}</p>

        <div className='details-grid'>
          <div>
            <span className='detail-item-label'>Date</span>
            <span className='detail-item-value'>{event.date}</span>
          </div>
          <div>
            <span className='detail-item-label'>Capacity</span>
            <span className='detail-item-value'>
              {event.registered} of {event.seats} taken
            </span>
          </div>
          <div>
            <span className='detail-item-label'>Club</span>
            <span className='detail-item-value'>{event.club}</span>
          </div>
        </div>

        {user && user.role === 'admin' && (
          <div>
            <button type='button' className='btn btn-danger' onClick={handleDelete}>
              Delete Event
            </button>
          </div>
        )}
      </article>
    </main>
  );
}
