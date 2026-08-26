import { reviews } from '../data/mockData';

function Stars({ n }) {
  return (
    <div className="flex gap-0.5 text-gold" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={i < n ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  );
}

export default function WhatIsMuse() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <p className="eyebrow mb-2">What is Muse</p>
        <h2 className="font-display text-2xl sm:text-3xl mb-3">
          The most trendy pieces, picked by our customers
        </h2>
        <p className="text-plum/55 leading-relaxed">
          Muse is a shared storefront for the small, women-run shops you already screenshot
          from Instagram — one cart, one checkout, real reviews from real buyers on every piece.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {reviews.map((r) => (
          <div key={r._id} className="card p-5 flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <img src={r.productImage} alt="" className="w-11 h-11 rounded-lg object-cover" />
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">{r.productName}</p>
                <Stars n={r.rating} />
              </div>
            </div>
            <p className="text-sm text-plum/60 leading-relaxed mb-3 flex-1">"{r.text}"</p>
            <p className="eyebrow">{r.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
