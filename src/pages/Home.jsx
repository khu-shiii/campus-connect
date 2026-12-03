import { useState, useEffect } from 'react';
import { Calendar, Layers, CheckCircle2, Search, X, Sparkles, AlertCircle } from 'lucide-react';
import { getEvents, getMyRsvps, rsvpEvent, cancelRsvp } from '../api';
import { useAuth } from '../AuthContext';
import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';

const categories = ['All', 'Tech', 'Cultural', 'Sports'];

export default function Home() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [myIds, setMyIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');

  async function loadData() {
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

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function toggleRegister(id) {
    try {
      if (myIds.includes(id)) {
        await cancelRsvp(id);
      } else {
        await rsvpEvent(id);
      }
      await loadData();
    } catch (err) {
      alert(err.message);
    }
  }

  const filtered = events
    .filter(
      (e) =>
        e.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === 'All' || e.category === category)
    )
    .sort((a, b) => {
      if (sortBy === 'seats') {
        return (b.seats - b.registered) - (a.seats - a.registered);
      }
      if (sortBy === 'popular') {
        return b.registered - a.registered;
      }
      return String(a.date).localeCompare(String(b.date));
    });

  if (loading) {
    return (
      <main className='container'>
        <section className='hero'>
          <div className='hero-content'>
            <span className='hero-badge'>
              <Sparkles size={13} /> Campus Events Hub
            </span>
            <h1>Discover Campus Life &amp; Opportunities</h1>
            <p>Explore upcoming hackathons, cultural nights, and tournaments across campus.</p>
          </div>
        </section>
        <section className='events-grid' style={{ marginTop: 48 }} aria-label='Loading events'>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className='skeleton-card'>
              <div className='skeleton-banner' />
              <div className='skeleton-body'>
                <div className='skeleton-line w-30' />
                <div className='skeleton-line w-75' />
                <div className='skeleton-line w-55' />
                <div className='skeleton-line w-100' />
              </div>
            </div>
          ))}
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className='container'>
        <div role='alert' className='error-banner'>
          <AlertCircle size={18} />
          <span>Could not load events: {error}</span>
        </div>
      </main>
    );
  }

  return (
    <main className='container'>
      <section className='hero'>
        <div className='hero-content'>
          <span className='hero-badge'>
            <Sparkles size={13} /> Campus Events Hub
          </span>
          <h1>Discover Campus Life &amp; Opportunities</h1>
          <p>Explore upcoming tech workshops, cultural fests, and sports tournaments—reserve your spot in one click.</p>
        </div>
      </section>

      <section className='stats-grid'>
        <StatCard label='Total Events' value={events.length} icon={Calendar} tone='indigo' />
        <StatCard label='Showing Now' value={filtered.length} icon={Layers} tone='purple' />
        <StatCard label='My RSVPs' value={myIds.length} icon={CheckCircle2} tone='emerald' />
      </section>

      <section className='toolbar'>
        <div className='search-box'>
          <Search size={16} className='search-icon' />
          <input
            type='text'
            placeholder='Search events by title...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label='Search events'
          />
          {search && (
            <button
              type='button'
              className='search-clear'
              onClick={() => setSearch('')}
              aria-label='Clear search'
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className='chip-group'>
          {categories.map((c) => (
            <button
              key={c}
              type='button'
              className={c === category ? 'chip active' : 'chip'}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <select
          className='sort-select'
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label='Sort events'
        >
          <option value='date'>Sort: Date</option>
          <option value='seats'>Sort: Available Seats</option>
          <option value='popular'>Sort: Most Popular</option>
        </select>
      </section>

      {filtered.length === 0 ? (
        <div className='empty-state'>
          <div className='empty-icon'>
            <Search size={22} />
          </div>
          <h3>No events match your filters</h3>
          <p className='muted'>Try clearing your search or switching back to all categories.</p>
          <button
            type='button'
            className='btn btn-secondary'
            onClick={() => {
              setSearch('');
              setCategory('All');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className='events-grid'>
          {filtered.map((e) => (
            <EventCard
              key={e.id}
              event={e}
              isRegistered={myIds.includes(e.id)}
              onToggle={user ? toggleRegister : null}
            />
          ))}
        </section>
      )}
    </main>
  );
}
