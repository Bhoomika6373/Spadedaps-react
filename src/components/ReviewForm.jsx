import { useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { api } from '../api/client.js';

export default function ReviewForm() {
  const { data: reviews, loading, error, retry, setData } = useFetch('/reviews');
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || text.trim().length < 10) {
      setMsg('Enter your name and a review of at least 10 characters.');
      return;
    }
    setSaving(true);
    try {
      const body = JSON.stringify({ name: name.trim(), rating, text: text.trim() });
      const saved = await api('/reviews', { method: 'POST', body });
      setData((list) => [saved, ...list]);
      setName('');
      setText('');
      setRating(5);
      setMsg('Thank you! Your review has been added.');
    } catch {
      setMsg('Could not save your review. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await api(`/reviews/${id}`, { method: 'DELETE' });
      setData((list) => list.filter((r) => r.id !== id));
    } catch {
      setMsg('Could not delete the review.');
    }
  };

  return (
    <>
      {loading && <p role="status">Loading reviews…</p>}
      {error && <p role="alert">Could not load reviews. <button className="btn-outline" onClick={retry}>Try again</button></p>}
      {!loading && !error && reviews.length === 0 && <p>No customer reviews yet.</p>}

      {reviews.length > 0 && (
        <div className="reviews-grid user-reviews">
          {reviews.map((r) => (
            <article className="review-card" key={r.id}>
              <p className="review-stars">{'★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)}</p>
              <p className="review-text">"{r.text}"</p>
              <p className="review-name">{r.name}</p>
              <p className="review-role">
                Customer Review ·{' '}
                <button className="review-delete" onClick={() => remove(r.id)}>Delete</button>
              </p>
            </article>
          ))}
        </div>
      )}

      <form className="review-form" onSubmit={onSubmit}>
        <h3>Leave a Review</h3>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <div className="star-picker" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              type="button"
              key={n}
              className={n <= rating ? 'on' : ''}
              onClick={() => setRating(n)}
              aria-label={`${n} star`}
            >
              ★
            </button>
          ))}
        </div>
        <textarea
          placeholder="Write your review..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <button type="submit" className="btn-submit" disabled={saving}>{saving ? 'Saving…' : 'Submit Review'}</button>
        {msg && <p className="review-msg">{msg}</p>}
      </form>
    </>
  );
}