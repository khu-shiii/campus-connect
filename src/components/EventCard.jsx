import { Link } from 'react-router-dom';
import { Calendar, Users, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

function formatDate(dateStr) {
  if (!dateStr) return 'TBD';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function EventCard({ event, isRegistered, onToggle }) {
  const seats = Number(event.seats) || 1;
  const registered = Number(event.registered) || 0;
  const seatsLeft = seats - registered;
  const fillPercent = Math.min(100, Math.round((registered / seats) * 100));
  const categorySlug = (event.category || 'tech').toLowerCase();
  const fillTone = seatsLeft <= 0 ? 'full' : fillPercent >= 75 ? 'medium' : 'low';

  return (
    <article className='event-card fade-in'>
      <div className={`event-banner ${categorySlug}`} />
      <div className='event-body'>
        <div className='event-top-row'>
          <span className={`badge badge-${categorySlug}`}>{event.category}</span>
          <span className='event-date-pill'>
            <Calendar size={13} />
            {formatDate(event.date)}
          </span>
        </div>

        <h3 className='event-title'>
          <Link to={`/events/${event.id}`}>{event.title}</Link>
        </h3>

        <div className='event-host'>
          <Users size={14} />
          <span>{event.club}</span>
        </div>

        <div className='capacity-wrap'>
          <div className='capacity-meta'>
            <span>{registered} / {seats} spots filled</span>
            <span className={`capacity-status ${seatsLeft <= 0 ? 'sold-out' : ''}`}>
              {seatsLeft > 0 ? `${seatsLeft} left` : 'Sold out'}
            </span>
          </div>
          <div className='capacity-bar'>
            <div
              className={`capacity-fill ${fillTone}`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>

        <div className='event-actions'>
          {onToggle ? (
            <button
              className={`btn btn-flex ${isRegistered ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => onToggle(event.id)}
              disabled={seatsLeft <= 0 && !isRegistered}
            >
              {isRegistered ? (
                <>
                  <XCircle size={15} />
                  Cancel RSVP
                </>
              ) : (
                <>
                  <CheckCircle2 size={15} />
                  RSVP Now
                </>
              )}
            </button>
          ) : (
            <Link to='/login' className='btn btn-secondary btn-flex'>
              Login to RSVP
            </Link>
          )}
          <Link to={`/events/${event.id}`} className='details-link'>
            Details <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
