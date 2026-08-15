import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, ThumbsUp, Filter, Sparkles, X, User } from 'lucide-react';
import { STORE_RATING, INITIAL_REVIEWS } from '../data/reviews';
import { ReviewItem } from '../types';
import { useShop } from '../context/ShopContext';

export const ReviewsSection: React.FC = () => {
  const { showToast } = useShop();
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [writeModalOpen, setWriteModalOpen] = useState(false);

  // Form State
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [location, setLocation] = useState('Nagaon, Assam');

  const filteredReviews = reviewsList.filter((r) =>
    filterRating === 'all' ? true : r.rating === filterRating
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) {
      showToast('Please provide your name and review feedback', 'error');
      return;
    }

    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      rating,
      date: 'Just now',
      title: title.trim() || 'Wonderful shopping experience',
      comment: comment.trim(),
      verified: true,
      location: location.trim() || 'Nagaon',
    };

    setReviewsList([newRev, ...reviewsList]);
    setWriteModalOpen(false);
    showToast('Thank you for sharing your feedback with Sayar Store!', 'success');

    // Reset Form
    setAuthor('');
    setTitle('');
    setComment('');
    setRating(5);
  };

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-white border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#FAF4EB] text-[#8C6D2B] border border-[#E8DFC8] mb-3">
            <Sparkles className="w-3 h-3 text-[#A47E38]" />
            <span>Community Voice</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#141414]">
            Customer Feedback & Reviews
          </h2>
          <p className="text-sm sm:text-base text-[#6B655D] mt-2">
            Read what shoppers from Nagaon and across Assam have to say about their experience at Sayar Store.
          </p>
        </div>

        {/* Rating Breakdown Card */}
        <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 border border-[#E8E2D9] mb-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Big Score */}
            <div className="lg:col-span-4 text-center lg:text-left lg:border-r border-[#E0D8CB] lg:pr-8">
              <div className="inline-flex items-baseline gap-2">
                <span className="font-editorial text-6xl sm:text-7xl font-bold text-[#141414]">
                  {STORE_RATING.score}
                </span>
                <span className="text-xl text-[#7A7368] font-medium">/ 5.0</span>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-1 text-[#F5B83D] my-2">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
                <Star className="w-5 h-5 fill-current opacity-70" />
              </div>

              <p className="text-sm font-semibold text-[#141414]">
                Based on {STORE_RATING.totalReviews} Google customer reviews
              </p>
              <p className="text-xs text-[#7A7368] mt-1">
                Haibargaon, Daccapatty • Nagaon, Assam
              </p>

              <button
                onClick={() => setWriteModalOpen(true)}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white hover:bg-[#2C2925] text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-sm"
                id="reviews-write-modal-btn"
              >
                <MessageSquarePlus className="w-4 h-4 text-[#C5A059]" />
                <span>Write a Review</span>
              </button>
            </div>

            {/* Middle Rating Bars */}
            <div className="lg:col-span-5 space-y-2">
              {[
                { stars: 5, count: STORE_RATING.breakdown.fiveStar, pct: 47 },
                { stars: 4, count: STORE_RATING.breakdown.fourStar, pct: 25 },
                { stars: 3, count: STORE_RATING.breakdown.threeStar, pct: 16 },
                { stars: 2, count: STORE_RATING.breakdown.twoStar, pct: 7 },
                { stars: 1, count: STORE_RATING.breakdown.oneStar, pct: 5 },
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-12 font-medium text-[#554F46] flex items-center gap-1">
                    {row.stars} <Star className="w-3 h-3 fill-[#F5B83D] text-[#F5B83D]" />
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-[#E8E2D9] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#C5A059]"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono text-[#7A7368]">{row.count}</span>
                </div>
              ))}
            </div>

            {/* Right Summary Info */}
            <div className="lg:col-span-3 text-center lg:text-left bg-white p-5 rounded-2xl border border-[#E8E2D9]">
              <div className="flex items-center gap-2 text-[#2E7D32] text-xs font-bold uppercase tracking-wider mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified Local Store</span>
              </div>
              <p className="text-xs text-[#554F46] leading-relaxed">
                "Honest advice on bridal wear, silk sarees, and festive kurtas in Nagaon with helpful fitting assistance."
              </p>
              <p className="text-[11px] font-mono text-[#8C8377] mt-3 pt-2 border-t border-[#F2ECE4]">
                Sample customer testimonials reflecting the 971 Google reviews dataset.
              </p>
            </div>

          </div>
        </div>

        {/* Filter Reviews by Star */}
        <div className="flex items-center justify-between gap-4 flex-wrap mb-8 pb-4 border-b border-[#E8E2D9]">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-xs font-semibold text-[#7A7368] flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </span>
            <button
              onClick={() => setFilterRating('all')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                filterRating === 'all'
                  ? 'bg-[#141414] text-white'
                  : 'bg-[#F4EFEB] text-[#554F46] hover:bg-[#E8E2D9]'
              }`}
            >
              All ({reviewsList.length})
            </button>
            {[5, 4, 3].map((st) => (
              <button
                key={st}
                onClick={() => setFilterRating(st)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all flex items-center gap-1 ${
                  filterRating === st
                    ? 'bg-[#141414] text-white'
                    : 'bg-[#F4EFEB] text-[#554F46] hover:bg-[#E8E2D9]'
                }`}
              >
                <span>{st}</span>
                <Star className="w-3 h-3 fill-[#F5B83D] text-[#F5B83D]" />
              </button>
            ))}
          </div>

          <p className="text-xs text-[#7A7368]">
            Showing <strong>{filteredReviews.length}</strong> testimonials
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-white border border-[#E8E2D9] hover:border-[#D5C6B0] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-[#F5B83D]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-current' : 'text-[#E0D8CB]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-[#8C8377]">{rev.date}</span>
                </div>

                {/* Title */}
                <h4 className="font-editorial text-base font-bold text-[#141414] mb-2 leading-snug">
                  "{rev.title}"
                </h4>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-[#554F46] leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 pt-4 border-t border-[#F2ECE4] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#FAF4EB] text-[#8C6D2B] font-bold flex items-center justify-center text-xs">
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-[#141414]">{rev.author}</p>
                    <p className="text-[10px] text-[#7A7368]">{rev.location}</p>
                  </div>
                </div>

                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#2E7D32] bg-[#E8F5E9] px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Write a Review Modal */}
      {writeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setWriteModalOpen(false)}
          />

          <div className="relative w-full max-w-lg bg-[#FAF7F2] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E8E2D9] z-10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E2D9] mb-5">
              <div>
                <h3 className="font-editorial text-2xl font-bold text-[#141414]">
                  Share Your Experience
                </h3>
                <p className="text-xs text-[#7A7368] mt-0.5">
                  Review Sayar Store (Haibargaon, Nagaon, Assam)
                </p>
              </div>
              <button
                onClick={() => setWriteModalOpen(false)}
                className="p-2 rounded-full hover:bg-[#EAE2D8] text-[#141414]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              {/* Star Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1.5">
                  Your Overall Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setRating(st)}
                      className="p-1 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          st <= rating
                            ? 'fill-[#F5B83D] text-[#F5B83D]'
                            : 'text-[#D0C7BA]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-[#141414] ml-2">
                    {rating} out of 5 stars
                  </span>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Jyotirmoy Borah"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                  Your City / Area
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Haibargaon, Nagaon"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                />
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                  Review Headline
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Beautiful fabric and helpful staff"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                />
              </div>

              {/* Comment */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#141414] mb-1">
                  Your Detailed Review *
                </label>
                <textarea
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about the fabric quality, fitting, customer service, or selection..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E8E2D9] focus:ring-2 focus:ring-[#C5A059] text-xs sm:text-sm text-[#141414]"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setWriteModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#7A7368] hover:bg-[#EAE2D8]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#141414] text-white hover:bg-[#C5A059] hover:text-[#141414] text-xs font-semibold tracking-wider uppercase transition-all shadow-md"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
