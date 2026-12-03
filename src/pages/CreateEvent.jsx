import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, AlertCircle } from 'lucide-react';
import { createEvent } from '../api';
import EventCard from '../components/EventCard';

const emptyForm = { title: '', club: '', category: 'Tech', date: '', seats: '' };

export default function CreateEvent() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.club.trim() || !form.date || Number(form.seats) <= 0) {
      setError('Please fill all fields. Seats must be more than 0.');
      return;
    }
    try {
      setSaving(true);
      setError('');
      await createEvent({ ...form, seats: Number(form.seats), registered: 0 });
      navigate('/');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  const previewEvent = {
    id: 'preview',
    title: form.title.trim() || 'Untitled Campus Event',
    club: form.club.trim() || 'Student Club',
    category: form.category || 'Tech',
    date: form.date || '2026-12-30',
    seats: Number(form.seats) > 0 ? Number(form.seats) : 50,
    registered: 0,
  };

  return (
    <main className='container fade-in'>
      <div className='predict-header'>
        <h1>Create Event</h1>
        <p className='muted'>Publish a new event and preview how it appears on the dashboard</p>
      </div>

      <div className='create-layout'>
        <form className='form-card' onSubmit={handleSubmit}>
          <label className='field-label'>Title
            <input
              className='input-control'
              name='title'
              placeholder='e.g. Winter Hackathon 2026'
              value={form.title}
              onChange={handleChange}
            />
          </label>
          <label className='field-label'>Club
            <input
              className='input-control'
              name='club'
              placeholder='e.g. Coding Club'
              value={form.club}
              onChange={handleChange}
            />
          </label>
          <label className='field-label'>Category
            <select
              className='input-control'
              name='category'
              value={form.category}
              onChange={handleChange}
            >
              <option>Tech</option>
              <option>Cultural</option>
              <option>Sports</option>
            </select>
          </label>
          <label className='field-label'>Date
            <input
              className='input-control'
              type='date'
              name='date'
              value={form.date}
              onChange={handleChange}
            />
          </label>
          <label className='field-label'>Seats
            <input
              className='input-control'
              type='number'
              name='seats'
              placeholder='50'
              value={form.seats}
              onChange={handleChange}
            />
          </label>

          {error && (
            <div role='alert' className='error-banner'>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button type='submit' className='btn btn-primary btn-full' disabled={saving}>
            <Plus size={16} />
            {saving ? 'Saving...' : 'Create event'}
          </button>
        </form>

        <div>
          <p className='muted' style={{ marginBottom: 10, fontWeight: 600 }}>Live Card Preview</p>
          <EventCard event={previewEvent} isRegistered={false} onToggle={() => {}} />
        </div>
      </div>
    </main>
  );
}
