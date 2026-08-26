import { useParams, Link } from 'react-router-dom';
import { useCatalogStore } from '../store/catalogStore';
import { useCartStore } from '../store/cartStore';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function ShopDetail() {
  const { id } = useParams();
  const seller = useCatalogStore((s) => s.sellers.find((sel) => sel._id === id));
  const products = useCatalogStore((s) => s.products);
  const addItem = useCartStore((s) => s.addItem);

  if (!seller) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="font-display text-2xl mb-2">This shop wandered off.</p>
        <Link to="/shops" className="text-rose hover:text-rose-dark">← Back to all shops</Link>
      </div>
    );
  }

  const shopProducts = products.filter((p) => p.sellerId === seller._id);

  return (
    <div>
      {/* Cover */}
      <section className="relative h-56 sm:h-72 bg-rose-texture bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-t from-blush via-wine/25 to-wine/40" />
      </section>

      <div className="max-w-6xl mx-auto px-6 -mt-16 relative">
        <div className="card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 mb-10">
          <img src={seller.avatar} alt="" className="w-24 h-24 rounded-full object-cover ring-4 ring-white shadow-soft shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-2xl">{seller.shopName}</h1>
              {seller.igConnected && (
                <span className="eyebrow bg-petal-light rounded-pin px-2.5 py-1">Instagram verified</span>
              )}
            </div>
            <p className="text-sm text-plum/50 mt-1">
              {seller.handle} · {seller.location} · {seller.followers} followers
            </p>
            <span className="eyebrow inline-block mt-2">{seller.category}</span>
          </div>
          <a
            href={`https://instagram.com/${seller.handle.replace('@', '')}`}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary shrink-0"
          >
            Follow on Instagram
          </a>
        </div>

        <div className="mb-6">
          <p className="eyebrow mb-2">In this shop</p>
          <h2 className="font-display text-2xl mb-1">
            {shopProducts.length} piece{shopProducts.length === 1 ? '' : 's'} from {seller.shopName}
          </h2>
          <p className="text-sm text-plum/50">Add anything here to your cart — it checks out alongside every other shop.</p>
        </div>

        {shopProducts.length === 0 ? (
          <div className="card p-14 text-center mb-14">
            <p className="font-display text-lg mb-2">This shop hasn't listed pieces yet</p>
            <p className="text-sm text-plum/50">Check back soon, or browse looks they've been pinned in.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 mb-14">
            {shopProducts.map((p) => (
              <div key={p._id} className="card overflow-hidden group">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium truncate">{p.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    {p.onSale ? (
                      <span className="text-sm font-tag">
                        <span className="text-rose-dark">{formatINR(p.salePrice)}</span>{' '}
                        <span className="text-plum/35 line-through text-xs">{formatINR(p.price)}</span>
                      </span>
                    ) : (
                      <span className="text-sm font-tag">{formatINR(p.price)}</span>
                    )}
                    <button
                      onClick={() => addItem(p._id)}
                      className="w-8 h-8 rounded-full bg-petal-light hover:bg-petal flex items-center justify-center shrink-0"
                      aria-label={`Add ${p.name} to cart`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
