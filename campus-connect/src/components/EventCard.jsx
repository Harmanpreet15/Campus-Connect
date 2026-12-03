import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * EventCard
 * Flat 2D dark translucent card with amber category badge, white serif title,
 * muted details, and solid/outline amber action button.
 */
export default function EventCard({ event, isRegistered, onToggle }) {
  const prefersReducedMotion = useReducedMotion();
  const seatsLeft = event.seats - event.registered;
  const isSoldOut = seatsLeft <= 0 && !isRegistered;

  return (
    <article className='event-card'>
      <div className='card-top'>
        <span className='amber-badge'>{event.category}</span>
        {isRegistered && (
          <span className='amber-badge' style={{ color: 'var(--success)', borderColor: 'rgba(61,220,151,0.35)', background: 'rgba(61,220,151,0.12)' }}>
            Registered
          </span>
        )}
      </div>

      <h3>
        <Link to={`/events/${event.id}`}>{event.title}</Link>
      </h3>

      <p className='card-meta'>
        {event.club} &middot; {event.date}
      </p>

      <p className={`card-seats ${seatsLeft <= 0 ? 'sold-out' : ''}`}>
        {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}
      </p>

      <div className='card-actions'>
        {onToggle ? (
          <motion.button
            type='button'
            className={isRegistered ? 'btn btn-outline' : 'btn btn-primary'}
            onClick={() => onToggle(event.id)}
            disabled={isSoldOut}
            whileTap={prefersReducedMotion || isSoldOut ? undefined : { scale: 0.97 }}
          >
            {isRegistered ? 'Cancel RSVP' : 'RSVP'}
          </motion.button>
        ) : (
          <Link to='/login' className='btn btn-primary'>
            Login to RSVP
          </Link>
        )}
        <Link to={`/events/${event.id}`} style={{ fontSize: '0.88rem', fontWeight: 600 }}>
          Details &rarr;
        </Link>
      </div>
    </article>
  );
}
