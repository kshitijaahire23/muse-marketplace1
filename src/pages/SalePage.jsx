import { useMemo, useState } from 'react';
import { categories } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import ProductCard from '../components/ProductCard';

export default function SalePage() {
  const allProducts = useCatalogStore((s) => s.products);
  const [activeCategory, setActiveCategory] = useState('All');

  const saleProducts = useMemo(
    () => allProducts.filter((p) => p.onSale && (activeCategory === 'All' || p.category === activeCategory)),
    [allProducts, activeCategory]
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      <p className="eyebrow mb-2 text-bloom">Live now</p>
      <h1 className="font-display text-3xl mb-2">The seasonal sale</h1>
      <p className="text-plum/50 mb-8">{saleProducts.length} pieces marked down, across every shop on Muse.</p>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 mb-8">
        {['All', ...categories].map((c) => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            aria-pressed={activeCategory === c}
            className={`px-4 py-2 rounded-pin text-sm whitespace-nowrap transition-colors ${
              activeCategory === c ? 'bg-rose text-white' : 'bg-petal-light text-plum/70 hover:bg-petal'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {saleProducts.length === 0 ? (
        <div className="card p-14 text-center">
          <p className="font-display text-xl mb-2">No sale pieces in that category yet</p>
          <button onClick={() => setActiveCategory('All')} className="btn-secondary">Clear filter</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {saleProducts.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
