import { useEffect, useRef, useState } from 'react';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { CloseIcon } from './Icons';

const MAX = 400;

export default function ReviewModal({ onClose, onAdded }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const firstField = useRef(null);

  useEffect(() => {
    firstField.current && firstField.current.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setError('');
    setSending(true);
    try {
      // Same fields as the old form (plus optional stars). It shows on the site straight away.
      // To hide one later, set approved: false on it in the Firebase console (or delete it).
      const review = {
        name: name.trim(),
        email: email.trim(),
        feedback: feedback.trim(),
        date: Timestamp.now(),
      };
      try {
        await addDoc(collection(db, 'feedbacks'), rating ? { ...review, rating } : review);
      } catch (err) {
        // If the database rules don't allow "rating" yet, save the review without it.
        if (!rating || err.code !== 'permission-denied') throw err;
        await addDoc(collection(db, 'feedbacks'), review);
      }
      if (onAdded) onAdded({ id: `new-${Date.now()}`, name: review.name, feedback: review.feedback, rating: rating || 5 });
      setSent(true);
    } catch (err) {
      setError("Sorry, that didn't go through. Please try again, or email me instead.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="rv-title">
        {sent ? (
          <div className="thanks">
            <img className="thanks-char" src="/images/portfolio/character.png" alt="" width="140" height="140" />
            <h2 id="rv-title" className="head">Thank you!</h2>
            <p className="muted">I really appreciate you taking the time to share this. It means a lot, and I'd love to work with you again.</p>
            <button type="button" className="btn btn-dark" style={{ marginTop: 8 }} onClick={onClose}>Back to the site</button>
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div className="modal-top">
              <div>
                <h2 id="rv-title" className="head">Leave a review</h2>
                <p className="muted" style={{ margin: '6px 0 0', fontSize: 15 }}>Worked with me? Share how it went.</p>
              </div>
              <button type="button" className="modal-close" onClick={onClose} aria-label="Close"><CloseIcon /></button>
            </div>
            <div className="fields">
              <label className="field">Your name
                <input ref={firstField} type="text" required maxLength={80} placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <label className="field">Email
                <input type="email" required maxLength={120} placeholder="you@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </label>
            </div>
            <div className="field">
              <span id="rv-stars">Your rating</span>
              <div className="star-pick" role="radiogroup" aria-labelledby="rv-stars" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <button
                    key={i}
                    type="button"
                    role="radio"
                    aria-checked={rating === i}
                    aria-label={`${i} star${i > 1 ? 's' : ''}`}
                    className={i <= (hover || rating) ? 'on' : ''}
                    onMouseEnter={() => setHover(i)}
                    onClick={() => setRating(i)}
                  >★</button>
                ))}
              </div>
            </div>
            <label className="field">Your review
              <textarea rows="5" required maxLength={MAX} placeholder="What was it like working with me? What did you like about the result?" value={feedback} onChange={(e) => setFeedback(e.target.value)} />
              <span className="hint" style={{ alignSelf: 'flex-end' }}>{feedback.length} / {MAX}</span>
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="modal-actions">
              <button type="button" className="btn btn-line" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-accent" disabled={sending}>{sending ? 'Sending…' : 'Submit review'}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
