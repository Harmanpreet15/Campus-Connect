import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../api';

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

  return (
    <main className='container'>
      <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.6rem)', marginBottom: 8 }}>
        Create <span className='amber-word'>Event</span>
      </h1>
      <p className='muted' style={{ marginBottom: 24 }}>
        Publish a new event to the campus calendar.
      </p>

      <section className='dark-card' style={{ maxWidth: 560 }}>
        <span className='pill-label'>Event Details</span>
        <form className='form' onSubmit={handleSubmit}>
          <label>
            Title
            <input
              name='title'
              value={form.title}
              onChange={handleChange}
              placeholder='e.g. Annual Design Symposium'
            />
          </label>
          <label>
            Club
            <input
              name='club'
              value={form.club}
              onChange={handleChange}
              placeholder='e.g. Fine Arts Society'
            />
          </label>
          <label>
            Category
            <select name='category' value={form.category} onChange={handleChange}>
              <option>Tech</option>
              <option>Cultural</option>
              <option>Sports</option>
            </select>
          </label>
          <label>
            Date
            <input type='date' name='date' value={form.date} onChange={handleChange} />
          </label>
          <label>
            Seats
            <input
              type='number'
              name='seats'
              value={form.seats}
              onChange={handleChange}
              placeholder='e.g. 120'
            />
          </label>
          {error && <p role='alert' className='error-box'>{error}</p>}
          <button type='submit' className='btn btn-primary' disabled={saving}>
            {saving ? 'Saving...' : 'Create Event'}
          </button>
        </form>
      </section>
    </main>
  );
}
