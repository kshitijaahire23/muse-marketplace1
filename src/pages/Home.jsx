import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { looks, categories, occasions } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import LookCard from '../components/LookCard';
import ProductCard from '../components/ProductCard';
import StoriesBar from '../components/StoriesBar';
import WhatIsMuse from '../components/WhatIsMuse';

const sortOptions = [
  { id: 'curated', label: 'Curated for you' },
  { id: 'price-low', label: 'Price: low to high' },
  { id: 'price-high', label: 'Price: high to low' },
  { id: 'most-pinned', label: 'Most pieces' },
];

const features = [
  {
    title: 'One cart, every shop',
    body: "Pin pieces from as many independent sellers as you like — you still check out once, in one go.",
  },
  {
    title: 'Instagram-verified sellers',
    body: 'Every shop on Muse is a real, women-run business we verify by their own Instagram Business account.',
  },
  {
    title: 'Ships from the source',
    body: "Each shop packs and posts your item themselves, so it arrives exactly like it looked on their page.",
  },
];

const categoryCovers = {
  Clothes: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
  Jewelry: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500&h=600&fit=crop',
  Shoes: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=600&fit=crop',
  Nails: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&h=600&fit=crop',
  Makeup: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=600&fit=crop',
};

function lookProducts(look) {
  const getProduct = useCatalogStore.getState().getProduct;
  return look.pins.map((p) => getProduct(p.productId)).filter(Boolean);
}

function lookTotal(look) {
  return lookProducts(look).reduce((sum, p) => sum + p.price, 0);
}

export default function Home() {
  const products = useCatalogStore((s) => s.products);
  const sellers = useCatalogStore((s) => s.sellers);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [activeOccasion, setActiveOccasion] = useState(searchParams.get('occasion') || 'All');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState('curated');

  // keep filters in sync if the header/search updates the URL after mount
  useEffect(() => {
    const cat = searchParams.get('category');
    const occ = searchParams.get('occasion');
    const q = searchParams.get('q');
    if (cat) setActiveCategory(cat);
    if (occ) setActiveOccasion(occ);
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const setFilters = (next) => {
    const params = {};
    if (next.category && next.category !== 'All') params.category = next.category;
    if (next.occasion && next.occasion !== 'All') params.occasion = next.occasion;
    if (next.query) params.q = next.query;
    setSearchParams(params, { replace: true });
  };

  const filteredLooks = useMemo(() => {
    let result = looks.filter((look) => {
      const items = lookProducts(look);
      const matchesCategory =
        activeCategory === 'All' || items.some((p) => p.category === activeCategory);
      const matchesOccasion =
        activeOccasion === 'All' || look.occasion === activeOccasion ||
        items.some((p) => p.occasions?.includes(activeOccasion));
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        look.title.toLowerCase().includes(q) ||
        items.some((p) => p.name.toLowerCase().includes(q));
      return matchesCategory && matchesOccasion && matchesQuery;
    });

    if (sortBy === 'price-low') result = [...result].sort((a, b) => lookTotal(a) - lookTotal(b));
    if (sortBy === 'price-high') result = [...result].sort((a, b) => lookTotal(b) - lookTotal(a));
    if (sortBy === 'most-pinned') result = [...result].sort((a, b) => b.pins.length - a.pins.length);

    return result;
  }, [activeCategory, activeOccasion, query, sortBy]);

  const bestSellers = useMemo(() => products.slice(0, 8), [products]);

  return (
    <div>
      {/* Instagram-style shoppable stories, right under the header */}
      <StoriesBar />

      {/* Hero — rose-wall photo, script tagline, and a plain-English "what we are" */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-rose-wall bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-wine-dark/80 via-wine/55 to-blush" />

        <div className="relative max-w-4xl mx-auto px-6 pt-16 pb-20 text-center flex flex-col items-center">
          <p className="eyebrow text-petal mb-5 tracking-[0.22em]">for the girls who screenshot everything</p>
          <p className="font-script text-4xl sm:text-5xl text-white leading-tight mb-2">
            Delicate as petals,
          </p>
          <p className="font-script text-4xl sm:text-5xl text-white leading-tight mb-8">
            unstoppable as a cart full of looks.
          </p>

          <div className="bg-white/95 backdrop-blur-sm rounded-card shadow-soft px-8 py-10 max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl leading-tight mb-4">
              Muse is where small, women-run shops become <span className="italic text-rose">one</span> shop.
            </h1>
            <p className="text-plum/60 leading-relaxed mb-7 max-w-xl mx-auto">
              We pin the dress, the earrings, and the shoes from independent Instagram sellers
              onto one shoppable photo. Add every piece to one cart. Pay once — it splits
              automatically between every shop, and each one ships your item themselves.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="#discover" className="btn-primary">Start browsing</a>
              <Link to="/sell" className="btn-secondary">I'm a seller →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by category — visual tiles, mirrors a real storefront nav */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="text-center mb-8">
          <p className="eyebrow mb-2">Shop by category</p>
          <h2 className="font-display text-2xl">Dresses to press-ons, in one cart</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {categories.map((c) => (
            <Link
              key={c}
              to={`/category/${c}`}
              className="group relative aspect-[4/5] rounded-card overflow-hidden"
            >
              <img src={categoryCovers[c]} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/10 to-transparent" />
              <span className="absolute bottom-3 left-0 right-0 text-white font-display text-lg text-center">{c}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Occasion strip */}
      <section className="bg-petal-light/60 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="eyebrow mb-4 text-center">Shopping for something specific?</p>
          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            {occasions.map((o) => (
              <button
                key={o.id}
                onClick={() => {
                  if (o.id === 'sale') { navigate('/sale'); return; }
                  setActiveOccasion(o.id);
                  setFilters({ category: activeCategory, occasion: o.id, query });
                  document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-5 py-2.5 rounded-pin text-sm font-medium transition-colors ${
                  activeOccasion === o.id
                    ? 'bg-rose text-white'
                    : o.id === 'sale'
                      ? 'bg-white text-bloom border border-bloom/40 hover:bg-bloom hover:text-white'
                      : 'bg-white text-plum/70 hover:bg-petal'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers — flat product grid, DL-style "grab and go" browsing */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="mb-8 flex items-baseline justify-between flex-wrap gap-2">
          <div>
            <p className="eyebrow mb-2">Trending now</p>
            <h2 className="font-display text-2xl">Best sellers across every shop</h2>
          </div>
          <a href="#discover" className="text-sm text-rose hover:text-rose-dark">Browse full looks →</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {bestSellers.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </section>

      {/* Instagram partners — the shops behind everything on the site */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="text-center mb-8">
          <p className="eyebrow mb-2">Our Instagram partners</p>
          <h2 className="font-display text-2xl mb-2">Shops we've verified, in real life</h2>
          <p className="text-sm text-plum/50 max-w-md mx-auto">
            Every seller below runs their own Instagram Business page — follow them there, or shop
            their whole catalog right here.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {sellers.map((s) => (
            <Link
              key={s._id}
              to={`/shop/${s._id}`}
              className="card p-5 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-200"
            >
              <div className="relative mb-3">
                <img src={s.avatar} alt="" className="w-16 h-16 rounded-full object-cover ring-4 ring-petal-light" />
                {s.igConnected && (
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-petal to-rose flex items-center justify-center ring-2 ring-white">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg>
                  </span>
                )}
              </div>
              <p className="text-sm font-medium">{s.shopName}</p>
              <p className="text-xs text-plum/45 mb-1">{s.handle} · {s.followers}</p>
              <span className="eyebrow">{s.category}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Muse — three-up, fills the "why should I care" gap */}
      <section className="bg-petal-light/60 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="eyebrow mb-2">Why Muse</p>
            <h2 className="font-display text-2xl">What we actually do</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={f.title} className="card p-6 text-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-petal to-rose text-white font-tag flex items-center justify-center mx-auto mb-4">
                  {i + 1}
                </div>
                <h3 className="font-display text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-plum/55 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover feed + working filters */}
      <section id="discover" className="max-w-7xl mx-auto px-6 py-14 scroll-mt-24">
        <div className="mb-6">
          <p className="eyebrow mb-2">Browse looks</p>
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <h2 className="font-display text-2xl">Find your next look</h2>
            <span className="text-sm text-plum/45">
              {filteredLooks.length} of {looks.length} looks
            </span>
          </div>
        </div>

        {/* Filter bar: search + category chips + occasion chips + sort — all functional */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="relative max-w-sm">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3D2C33" strokeWidth="2" className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40">
              <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setFilters({ category: activeCategory, occasion: activeOccasion, query: e.target.value }); }}
              placeholder="Search a look or a piece…"
              className="w-full rounded-pin border border-plum/15 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-rose outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {['All', ...categories].map((c) => (
              <button
                key={c}
                onClick={() => { setActiveCategory(c); setFilters({ category: c, occasion: activeOccasion, query }); }}
                aria-pressed={activeCategory === c}
                className={`px-4 py-2 rounded-pin text-sm whitespace-nowrap transition-colors ${
                  activeCategory === c ? 'bg-rose text-white' : 'bg-petal-light text-plum/70 hover:bg-petal'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {['All', ...occasions.map((o) => o.id)].map((occId) => {
                const label = occId === 'All' ? 'All occasions' : occasions.find((o) => o.id === occId).label;
                return (
                  <button
                    key={occId}
                    onClick={() => { setActiveOccasion(occId); setFilters({ category: activeCategory, occasion: occId, query }); }}
                    aria-pressed={activeOccasion === occId}
                    className={`px-3.5 py-1.5 rounded-pin text-xs font-medium whitespace-nowrap border transition-colors ${
                      activeOccasion === occId
                        ? 'bg-plum text-blush border-plum'
                        : 'bg-white text-plum/60 border-plum/15 hover:border-plum/30'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-pin border border-plum/15 bg-white text-sm px-4 py-2.5 focus:border-rose outline-none shrink-0"
              aria-label="Sort looks"
            >
              {sortOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredLooks.length === 0 ? (
          <div className="card p-14 text-center">
            <p className="font-display text-xl mb-2">No looks match that yet</p>
            <p className="text-sm text-plum/50 mb-6">Try a different category, or clear your search.</p>
            <button
              onClick={() => { setActiveCategory('All'); setActiveOccasion('All'); setQuery(''); setFilters({}); }}
              className="btn-secondary"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {filteredLooks.map((look) => (
              <LookCard key={look._id} look={look} />
            ))}
          </div>
        )}
      </section>

      {/* Rose divider strip — decorative, closes the page out on-theme */}
      <section className="relative h-28 bg-rose-texture bg-cover bg-center">
        <div className="absolute inset-0 bg-wine/45 flex items-center justify-center">
          <p className="font-script text-2xl sm:text-3xl text-white">shop the look, not the algorithm</p>
        </div>
      </section>

      {/* What is Muse — reviews & trending pieces */}
      <WhatIsMuse />
    </div>
  );
}
