import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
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
    try {
      await deleteEvent(id);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <main className='container'><p className='muted'>Loading...</p></main>;
  if (error) return <main className='container'><p role='alert' className='error'>{error}</p></main>;

  const seatsLeft = event.seats - event.registered;
  const fillPercent = Math.min(100, Math.round((event.registered / event.seats) * 100));
  const categoryClass = `badge badge-${(event.category || '').toLowerCase()}`;

  return (
    <main className='container'>
      <Link to='/'>&larr; Back to events</Link>
      <article className='card details'>
        <span className={categoryClass}>{event.category}</span>
        <h1>{event.title}</h1>
        <p className='muted'>Organised by {event.club}</p>

        <div className='details-meta'>
          <div className='details-meta-item'>
            <span>Date</span>
            <strong>{event.date}</strong>
          </div>
          <div className='details-meta-item'>
            <span>Capacity</span>
            <strong>{event.registered} of {event.seats} taken</strong>
          </div>
        </div>

        <div className='capacity'>
          <div className='capacity-text'>
            <span>Occupancy ({fillPercent}%)</span>
            <span className={seatsLeft <= 0 ? 'sold-out' : ''}>
              {seatsLeft > 0 ? `${seatsLeft} seats left` : 'Sold out'}
            </span>
          </div>
          <div className='bar'>
            <div
              className={`bar-fill ${seatsLeft <= 0 ? 'full' : ''}`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>

        {user && user.role === 'admin' && (
          <div className='card-actions'>
            <button className='btn btn-danger' onClick={handleDelete}>
              Delete event
            </button>
          </div>
        )}
      </article>
    </main>
  );
}
