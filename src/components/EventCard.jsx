import { Link } from 'react-router-dom';

function formatDate(dateStr) {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function EventCard({ event, isRegistered, onToggle }) {
  const seatsLeft = event.seats - event.registered;
  const fillPercent = Math.min(100, Math.round((event.registered / event.seats) * 100));
  const categoryClass = `badge badge-${(event.category || '').toLowerCase()}`;

  return (
    <article className='card'>
      <span className={categoryClass}>{event.category}</span>
      <h3><Link to={`/events/${event.id}`}>{event.title}</Link></h3>
      <p className='muted'>{event.club} · {formatDate(event.date)}</p>

      <div className='capacity'>
        <div className='capacity-text'>
          <span>{event.registered} / {event.seats} filled</span>
          <span className={seatsLeft <= 0 ? 'sold-out' : ''}>
            {seatsLeft > 0 ? `${seatsLeft} left` : 'Sold out'}
          </span>
        </div>
        <div className='bar'>
          <div
            className={`bar-fill ${seatsLeft <= 0 ? 'full' : ''}`}
            style={{ width: `${fillPercent}%` }}
          />
        </div>
      </div>

      <div className='card-actions'>
        {onToggle ? (
          <button
            className={`btn btn-full ${isRegistered ? 'btn-secondary' : ''}`}
            onClick={() => onToggle(event.id)}
            disabled={seatsLeft <= 0 && !isRegistered}
          >
            {isRegistered ? 'Cancel RSVP' : 'RSVP'}
          </button>
        ) : (
          <Link to='/login' className='btn btn-secondary btn-full'>
            Login to RSVP
          </Link>
        )}
      </div>
    </article>
  );
}
