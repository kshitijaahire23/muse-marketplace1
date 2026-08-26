import { useParams, Link } from 'react-router-dom';
import { looks } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import { useCartStore } from '../store/cartStore';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function LookDetail() {
  const { id } = useParams();
  const look = looks.find((l) => l._id === id);
  const getProduct = useCatalogStore((s) => s.getProduct);
  const getSeller = useCatalogStore((s) => s.getSeller);
  const addItem = useCartStore((s) => s.addItem);

  if (!look) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="font-display text-2xl mb-2">This look wandered off.</p>
        <Link to="/" className="text-rose hover:text-rose-dark">← Back to Discover</Link>
      </div>
    );
  }

  const lineItems = look.pins.map((p) => getProduct(p.productId)).filter(Boolean);
  const total = lineItems.reduce((sum, p) => sum + (p.onSale ? p.salePrice : p.price), 0);
  const uniqueSellers = [...new Set(lineItems.map((p) => p.sellerId))];

  const addWholeLook = () => lineItems.forEach((p) => addItem(p._id));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-[1.1fr,0.9fr] gap-10">
      <img
        src={look.media.url}
        alt={look.title}
        className="w-full rounded-card object-cover aspect-[4/5] shadow-soft"
      />

      <div>
        <p className="eyebrow mb-3">Complete the look</p>
        <h1 className="font-display text-3xl mb-2 leading-tight">{look.title}</h1>
        <p className="text-sm text-plum/50 mb-1">
          {lineItems.length} pieces from {uniqueSellers.length} independent shop{uniqueSellers.length > 1 ? 's' : ''}
        </p>
        <p className="text-xs text-plum/40 mb-8">Add pieces one by one, or grab the whole look below — either way, it's one checkout.</p>

        <div className="space-y-4 mb-8">
          {lineItems.map((product) => {
            const seller = getSeller(product.sellerId);
            return (
              <div key={product._id} className="card p-3 flex items-center gap-4">
                <img src={product.images[0]} alt={product.name} className="w-16 h-20 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{product.name}</p>
                  <Link to={`/shop/${seller._id}`} className="flex items-center gap-1.5 mt-1 w-fit hover:opacity-70">
                    <img src={seller.avatar} alt="" className="w-4 h-4 rounded-full object-cover" />
                    <span className="text-xs text-plum/45">{seller.shopName}</span>
                  </Link>
                </div>
                <span className="text-sm font-tag">
                  {product.onSale ? (
                    <>
                      <span className="text-rose-dark">{formatINR(product.salePrice)}</span>{' '}
                      <span className="text-plum/35 line-through text-xs">{formatINR(product.price)}</span>
                    </>
                  ) : (
                    formatINR(product.price)
                  )}
                </span>
                <button
                  onClick={() => addItem(product._id)}
                  className="w-8 h-8 rounded-full bg-petal-light hover:bg-petal flex items-center justify-center shrink-0"
                  aria-label={`Add ${product.name} to cart`}
                >
                  +
                </button>
              </div>
            );
          })}
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-plum/60">Whole look</span>
            <span className="font-display text-xl">{formatINR(total)}</span>
          </div>
          <button onClick={addWholeLook} className="btn-primary w-full">
            Add whole look to cart
          </button>
          <p className="text-xs text-plum/40 text-center mt-3">
            One checkout, even though it ships from {uniqueSellers.length} different shops.
          </p>
        </div>
      </div>
    </div>
  );
}
