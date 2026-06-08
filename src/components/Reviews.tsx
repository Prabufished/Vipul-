import React, { useState } from 'react';
import { Star, CheckCircle, Image, Plus, HelpCircle, Eye, ClipboardCheck } from 'lucide-react';
import { Review } from '../types';
import { MOCK_REVIEWS } from '../data/products';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [showForm, setShowForm] = useState(false);

  // Form input states
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  const [formAlert, setFormAlert] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !text) {
      alert('Please fill out your name and review details.');
      return;
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: author,
      rating: rating,
      text: text,
      date: new Date().toISOString().split('T')[0],
      verified: true
    };

    setReviews([newReview, ...reviews]);
    setAuthor('');
    setRating(5);
    setText('');
    setShowForm(false);
    setFormAlert(true);
    setTimeout(() => setFormAlert(false), 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-100" id="reviews-block-root">
      
      {/* alert notification */}
      {formAlert && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce-short">
          <div className="bg-emerald-500 h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900">✓</div>
          <div>
            <h5 className="text-xs font-bold font-mono">Review Published Successfully!</h5>
            <p className="text-[10px] text-slate-400 mt-0.5">Thank you for sharing your experience.</p>
          </div>
        </div>
      )}

      {/* Aggregate Score Header block */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-slate-50 border border-slate-100 p-6 sm:p-10 rounded-3xl" id="reviews-dashboard-stats">
        
        {/* Score count (4 cols) */}
        <div className="md:col-span-4 text-center md:text-left">
          <span className="text-[10px] text-slate-400 font-mono tracking-widest font-bold uppercase block mb-1">CUSTOMER TRUST INDEX</span>
          <div className="text-5xl font-black text-slate-900 tracking-tight font-mono">
            4.9 <span className="text-xl text-slate-400 font-normal">/ 5.0</span>
          </div>

          <div className="flex items-center justify-center md:justify-start text-amber-400 mt-2 gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>

          <p className="text-xs font-semibold text-slate-500 mt-3">Verified reviews count: 10,482</p>

          <button
            onClick={() => setShowForm(!showForm)}
            className="mt-6 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition cursor-pointer"
          >
            {showForm ? 'Cancel Review' : 'Write Verified Review'}
          </button>
        </div>

        {/* Rating Bars distribution (5 cols) */}
        <div className="md:col-span-5 flex flex-col gap-2 font-mono" id="ratings-distribution-bars">
          {[
            { stars: 5, pct: 92 },
            { stars: 4, pct: 6 },
            { stars: 3, pct: 1 },
            { stars: 2, pct: 0.5 },
            { stars: 1, pct: 0.5 }
          ].map((bar) => (
            <div key={bar.stars} className="flex items-center gap-3 text-xs text-slate-500 font-medium">
              <span className="w-4 shrink-0 font-bold">{bar.stars}★</span>
              <div className="flex-1 h-2 bg-slate-200/80 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${bar.pct}%` }} />
              </div>
              <span className="w-8 text-right font-bold text-slate-800 shrink-0">{bar.pct}%</span>
            </div>
          ))}
        </div>

        {/* Brand guarantee (3 cols) */}
        <div className="md:col-span-3 border-t md:border-t-0 md:border-l border-slate-200 pt-6 md:pt-0 md:pl-8 text-slate-500 text-xs">
          <span className="font-extrabold text-slate-800 block uppercase tracking-wider mb-2 font-mono">Our Quality Promise</span>
          <ul className="flex flex-col gap-2 font-medium">
            <li className="flex items-center gap-2">✓ Verified original owners</li>
            <li className="flex items-center gap-2">✓ Automated photo checks</li>
            <li className="flex items-center gap-2">✓ 3-Year iron warranty</li>
          </ul>
        </div>
      </div>

      {/* Review Submission panel inline drawer */}
      {showForm && (
        <div className="bg-white border-2 border-indigo-600/20 max-w-2xl mx-auto rounded-3xl p-6 sm:p-8 mt-10 animate-fade-in" id="review-input-form">
          <h3 className="text-sm font-bold text-slate-800 tracking-tight font-mono mb-4">Add Your Verified Customer Review</h3>
          <form onSubmit={handleSubmitReview} className="flex flex-col gap-4 text-xs font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Jennifer S."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  id="review-form-author"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">Assign Score Rating</label>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-700 focus:outline-none"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5/5 Excellent)</option>
                  <option value={4}>⭐⭐⭐⭐ (4/5 Very Good)</option>
                  <option value={3}>⭐⭐⭐ (3/5 Satisfactory)</option>
                  <option value={2}>⭐⭐ (2/5 Needs Fixing)</option>
                  <option value={1}>⭐ (1/5 Poor)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono block mb-2">Write Review description</label>
              <textarea
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                rows={3}
                placeholder="Share your experience about custom neon sizing, adapter assembly, and lighting vibrant colors..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                id="review-form-text"
              />
            </div>

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-3.5 rounded-xl transition"
            >
              Publish Verified Review
            </button>
          </form>
        </div>
      )}

      {/* Customer Reviews Cards Grid Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12" id="reviews-feed-grid">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="p-6 bg-white border border-slate-100 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-700 text-xs font-mono uppercase">
                    {r.author.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-800">{r.author}</h4>
                    <span className="text-[9px] text-slate-400 font-mono block mt-0.5">{r.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                  <CheckCircle className="h-3 w-3 text-emerald-600 shrink-0" />
                  <span className="text-[9.5px] font-bold text-slate-500 font-mono uppercase">Verified Buyer</span>
                </div>
              </div>

              {/* Star line */}
              <div className="flex text-amber-400 gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-3 w-3 ${i < r.rating ? 'fill-current' : 'text-slate-200'}`} />
                ))}
              </div>

              <p className="text-xs leading-relaxed text-slate-600 font-medium">
                "{r.text}"
              </p>
            </div>

            {/* Simulated customer purchase reference */}
            <div className="mt-5 pt-3.5 border-t border-slate-50 text-[10px] text-slate-400 flex items-center gap-1 font-mono">
              <span>Item purchased:</span>
              <span className="font-bold text-slate-600 uppercase">LED Neon Support Bracket Custom</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
