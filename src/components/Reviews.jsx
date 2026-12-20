import { useCallback, useEffect, useState } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../firebase';
import ReviewModal from './ReviewModal';

// Old entries that are not reviews (any name containing these words is hidden).
const HIDDEN_NAMES = ['nabeela'];

const Stars = ({ n }) => (
  <span className="stars" aria-label={`${n} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => <span key={i} className={i <= n ? 'on' : ''} aria-hidden="true">★</span>)}
  </span>
);

// Shown only if Firebase can't be reached, so the section is never empty.
const FALLBACK = [
  { id: 'f1', name: 'Rehab Fatima', feedback: "I've been working with Muskan on different projects for a long time, and she has made each one feel like a breeze with her professionalism and honest suggestions. For all design work, Muskan is my go-to person." },
  { id: 'f2', name: 'Aima', feedback: 'We had an absolutely amazing experience working with Muskan! She delivered the best designs we could ask for — exceptional quality, incredibly responsive to our feedback, and everything on time.' },
  { id: 'f3', name: 'Tashfa', feedback: "She goes out of her way to meet client demands and make sure the end product is up to the mark. The most professional graphic designer I've come across." },
];

export default function Reviews() {
  const [reviews, setReviews] = useState(null); // null = still loading
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, 'feedbacks'), orderBy('date', 'desc')));
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          // Old reviews have no "approved" field and still show.
          // Anything marked approved: false stays hidden.
          .filter((r) => r.approved !== false && r.feedback && String(r.feedback).trim())
          // Messages that are not reviews (e.g. an enquiry) stay hidden.
          .filter((r) => !HIDDEN_NAMES.some((h) => String(r.name || '').toLowerCase().includes(h)))
          // Only name, text and stars are kept. Email is never shown.
          .map((r) => ({
            id: r.id,
            name: r.name || 'Client',
            feedback: String(r.feedback).trim(),
            // Older reviews were saved before stars existed, so they show 5 stars for now.
            rating: Number.isInteger(r.rating) && r.rating >= 1 && r.rating <= 5 ? r.rating : 5,
          }));
        // Offline, Firebase answers from an empty cache: show the saved reviews instead.
        if (alive) setReviews(list.length === 0 && snap.metadata.fromCache ? FALLBACK : list);
      } catch (err) {
        if (alive) setReviews(FALLBACK);
      }
    })();
    return () => { alive = false; };
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return (
    <section id="reviews" className="wrap reviews">
      <div className="sec-title reveal">
        <h2 className="head">Kind words</h2>
        <span>From clients</span>
      </div>
      <div className="review-grid">
        {reviews === null
          ? [0, 1, 2].map((i) => <div key={i} className="review review-skel" aria-hidden="true" />)
          : reviews.map((r) => (
            <figure key={r.id} className="review lift">
              <Stars n={r.rating || 5} />
              <blockquote>“{r.feedback.replace(/^["“]+|["”]+$/g, '')}”</blockquote>
              <figcaption><b>{r.name}</b></figcaption>
            </figure>
          ))}
        <div className="review-cta lift">
          <div>
            <p className="head" style={{ fontSize: 22 }}>Worked with me?</p>
            <p className="muted" style={{ marginTop: 6, fontSize: 15 }}>Leave a review. It shows up here right away.</p>
          </div>
          <button type="button" className="btn btn-dark" onClick={() => setOpen(true)}>Write a review</button>
        </div>
      </div>
      {open && <ReviewModal onClose={close} onAdded={(r) => setReviews((list) => [r, ...(list || [])])} />}
    </section>
  );
}
