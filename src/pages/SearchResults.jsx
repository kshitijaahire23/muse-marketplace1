import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { categories } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import ProductCard from '../components/ProductCard';

// This is what the header search box actually lands on now. It matches
// against product names, product category (so "shoes" surfaces every
// shoe in the catalog, not just ones with "shoes" in the title), and
// seller/shop names — with quick links into the matching categories too.
export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const products = useCatalogStore((s) => s.products);
  const sellers = useCatalogStore((s) => s.sellers);

  const q = query.trim().toLowerCase();

  const matchedCategories = useMemo(
    () => categories.filter((c) => q && (c.toLowerCase().includes(q) || q.includes(c.toLowerCase()))),
    [q]
  );

  const results = useMemo(() => {
    if (!q) return [];
    return products.filter((p) => {
      const seller = sellers.find((s) => s._id === p.sellerId);
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (seller && seller.shopName.toLowerCase().includes(q))
      );
    });
  }, [q, products, sellers]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="max-w-xl mb-8 relative"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="2" className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-40">
          <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
        <input
          autoFocus
          type="text"
          defaultValue={query}
          onChange={(e) => setSearchParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
          placeholder="Search a look, a piece, or a shop…"
          className="w-full rounded-pin border border-plum/15 bg-white pl-10 pr-4 py-3 text-sm focus:border-rose outline-none"
        />
      </form>

      {!q ? (
        <p className="text-plum/50">Start typing to search across every shop on Muse.</p>
      ) : (
        <>
          <p className="text-plum/50 mb-2">
            {results.length} result{results.length === 1 ? '' : 's'} for "{query}"
          </p>

          {matchedCategories.length > 0 && (
            <div className="flex items-center gap-2 mb-8 flex-wrap">
              <span className="text-sm text-plum/45">Jump to category:</span>
              {matchedCategories.map((c) => (
                <Link key={c} to={`/category/${c}`} className="px-3.5 py-1.5 rounded-pin bg-petal-light text-plum/70 text-sm hover:bg-petal transition-colors">
                  {c}
                </Link>
              ))}
            </div>
          )}

          {results.length === 0 ? (
            <div className="card p-14 text-center">
              <p className="font-display text-xl mb-2">Nothing matched "{query}"</p>
              <p className="text-sm text-plum/50 mb-6">Try a category name like "shoes" or "makeup", or a shop name.</p>
              <Link to="/" className="btn-secondary">Back to Discover</Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {results.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
