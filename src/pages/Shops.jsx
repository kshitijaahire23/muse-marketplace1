import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { categories as allCategories } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';

export default function Shops() {
  const sellers = useCatalogStore((s) => s.sellers);
  const categories = useMemo(() => ['All', ...allCategories], []);
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sellers.filter((s) => {
      const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
      const matchesQuery =
        !q || s.shopName.toLowerCase().includes(q) || s.location.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query, sellers]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <p className="eyebrow mb-3">Directory</p>
      <h1 className="font-display text-3xl mb-2">Every shop on Muse</h1>
      <p className="text-plum/55 mb-10">Independent, women-run, and shoppable — no DMs required.</p>

      <div className="flex flex-col gap-4 mb-8">
        <div className="relative max-w-sm">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3D2C33" strokeWidth="2" className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40">
            <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shops or cities…"
            className="w-full rounded-pin border border-plum/15 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-rose outline-none"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              aria-pressed={activeCategory === c}
              className={`px-4 py-2 rounded-pin text-sm whitespace-nowrap transition-colors ${
                activeCategory === c ? 'bg-plum text-blush' : 'bg-petal-light text-plum/70 hover:bg-petal'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="text-sm text-plum/45">{filtered.length} of {sellers.length} shops</p>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-14 text-center">
          <p className="font-display text-xl mb-2">No shops match that yet</p>
          <button
            onClick={() => { setActiveCategory('All'); setQuery(''); }}
            className="btn-secondary"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {filtered.map((s) => (
            <Link
              key={s._id}
              to={`/shop/${s._id}`}
              className="card p-5 flex items-center gap-4 hover:-translate-y-1 transition-transform duration-200"
            >
              <img src={s.avatar} alt="" className="w-14 h-14 rounded-full object-cover shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{s.shopName}</p>
                <p className="text-xs text-plum/45 truncate">{s.handle} · {s.location}</p>
                <span className="eyebrow">{s.category}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
