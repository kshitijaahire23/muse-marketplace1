import { useMemo, useState } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { categories, occasions } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import ProductCard from '../components/ProductCard';

const sortOptions = [
  { id: 'curated', label: 'Curated for you' },
  { id: 'price-low', label: 'Price: low to high' },
  { id: 'price-high', label: 'Price: high to low' },
];

// A real landing page per category — this is what "Shop by category" and
// the header mega-menu actually take you to, instead of just scrolling
// the homepage to the Discover section.
export default function CategoryPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const allProducts = useCatalogStore((s) => s.products);
  const category = categories.find((c) => c.toLowerCase() === (slug || '').toLowerCase());

  const [activeOccasion, setActiveOccasion] = useState(searchParams.get('occasion') || 'All');
  const [sortBy, setSortBy] = useState('curated');
  const [onSaleOnly, setOnSaleOnly] = useState(searchParams.get('occasion') === 'sale');

  const filtered = useMemo(() => {
    let result = allProducts.filter((p) => {
      if (!category) return false;
      const matchesCategory = p.category === category;
      const matchesOccasion = activeOccasion === 'All' || p.occasions?.includes(activeOccasion);
      const matchesSale = !onSaleOnly || p.onSale;
      return matchesCategory && matchesOccasion && matchesSale;
    });
    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => (a.onSale ? a.salePrice : a.price) - (b.onSale ? b.salePrice : b.price));
    }
    if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => (b.onSale ? b.salePrice : b.price) - (a.onSale ? a.salePrice : a.price));
    }
    return result;
  }, [allProducts, category, activeOccasion, onSaleOnly, sortBy]);

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="font-display text-2xl mb-3">We don't have a "{slug}" category.</p>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {categories.map((c) => (
            <Link key={c} to={`/category/${c}`} className="btn-secondary !py-2 !px-4 text-sm">{c}</Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      <p className="eyebrow mb-2">Category</p>
      <h1 className="font-display text-3xl mb-2">{category}</h1>
      <p className="text-plum/50 mb-8">
        {filtered.length} piece{filtered.length === 1 ? '' : 's'} from independent shops on Muse.
      </p>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        {['All', ...occasions.map((o) => o.id)].map((occId) => {
          const label = occId === 'All' ? 'All occasions' : occasions.find((o) => o.id === occId).label;
          return (
            <button
              key={occId}
              onClick={() => setActiveOccasion(occId)}
              aria-pressed={activeOccasion === occId}
              className={`px-4 py-2 rounded-pin text-sm whitespace-nowrap transition-colors ${
                activeOccasion === occId ? 'bg-rose text-white' : 'bg-petal-light text-plum/70 hover:bg-petal'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
        <label className="flex items-center gap-2 text-sm text-plum/60 cursor-pointer select-none">
          <input type="checkbox" checked={onSaleOnly} onChange={(e) => setOnSaleOnly(e.target.checked)} className="accent-rose w-4 h-4" />
          Sale only
        </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-pin border border-plum/15 bg-white text-sm px-4 py-2.5 focus:border-rose outline-none"
          aria-label="Sort products"
        >
          {sortOptions.map((opt) => (
            <option key={opt.id} value={opt.id}>{opt.label}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-14 text-center">
          <p className="font-display text-xl mb-2">Nothing here yet for those filters</p>
          <button onClick={() => { setActiveOccasion('All'); setOnSaleOnly(false); }} className="btn-secondary">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
