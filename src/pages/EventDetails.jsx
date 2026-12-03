import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, Trash2, AlertCircle } from 'lucide-react';
import { getEvent, deleteEvent } from '../api';
import { useAuth } from '../AuthContext';

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    getEvent(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await deleteEvent(id);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <main className='container'><p className='muted'>Loading...</p></main>;
  if (error) {
    return (
      <main className='container'>
        <div role='alert' className='error-banner'>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      </main>
    );
  }

  const seats = Number(event.seats) || 1;
  const registered = Number(event.registered) || 0;
  const seatsLeft = seats - registered;
  const fillPercent = Math.min(100, Math.round((registered / seats) * 100));
  const categorySlug = (event.category || 'tech').toLowerCase();
  const fillTone = seatsLeft <= 0 ? 'full' : fillPercent >= 75 ? 'medium' : 'low';

  return (
    <main className='container fade-in'>
      <Link to='/' className='details-link'>
        <ArrowLeft size={15} /> Back to events
      </Link>

      <article className='details-card'>
        <div className={`event-banner ${categorySlug}`} />
        <div className='details-body'>
          <div>
            <span className={`badge badge-${categorySlug}`}>{event.category}</span>
          </div>

          <h1>{event.title}</h1>
          <p className='muted'>Organised by {event.club}</p>

          <div className='details-meta-grid'>
            <div className='details-meta-item'>
              <Calendar size={18} color='var(--indigo)' />
              <div>
                <small>Event Date</small>
                <strong>{event.date}</strong>
              </div>
            </div>
            <div className='details-meta-item'>
              <Users size={18} color='var(--indigo)' />
              <div>
                <small>Attendance</small>
                <strong>{registered} of {seats} seats taken</strong>
              </div>
            </div>
          </div>

          <div className='capacity-wrap'>
            <div className='capacity-meta'>
              <span>Occupancy ({fillPercent}%)</span>
              <span className={`capacity-status ${seatsLeft <= 0 ? 'sold-out' : ''}`}>
                {seatsLeft > 0 ? `${seatsLeft} spots remaining` : 'Sold out'}
              </span>
            </div>
            <div className='capacity-bar'>
              <div
                className={`capacity-fill ${fillTone}`}
                style={{ width: `${fillPercent}%` }}
              />
            </div>
          </div>

          {user && user.role === 'admin' && (
            <div>
              <button className='btn btn-danger-outline' onClick={handleDelete}>
                <Trash2 size={15} /> Delete Event
              </button>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
