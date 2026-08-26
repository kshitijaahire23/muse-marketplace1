import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCatalogStore } from '../store/catalogStore';
import { useCartStore } from '../store/cartStore';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

// The signature element of Muse: soft pastel "pins" placed directly on a
// seller's own photo/video, styled like the Instagram shopping tags these
// sellers already use — but each pin can belong to a *different* seller,
// which is what turns a single photo into a cross-shop "look".
export default function LookCard({ look, size = 'default' }) {
  const [activePin, setActivePin] = useState(null);
  const addItem = useCartStore((s) => s.addItem);
  const getProduct = useCatalogStore((s) => s.getProduct);
  const getSeller = useCatalogStore((s) => s.getSeller);
  const creator = getSeller(look.creatorSellerId);

  const heightClass = size === 'large' ? 'aspect-[4/5]' : 'aspect-[4/5]';

  return (
    <div className="group relative">
      <div className={`relative w-full ${heightClass} rounded-card overflow-hidden bg-petal-light`}>
        <img
          src={look.media.url}
          alt={look.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />

        {/* gentle gradient so pins & title stay legible on any photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-plum/35 via-transparent to-transparent pointer-events-none" />

        {look.pins.map((pin, idx) => {
          const product = getProduct(pin.productId);
          if (!product) return null;
          const isActive = activePin === idx;
          return (
            <div key={idx} className="absolute" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
              <button
                onClick={() => setActivePin(isActive ? null : idx)}
                aria-label={`Show ${product.name}`}
                className={`relative -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/90 shadow-pin flex items-center justify-center transition-transform ${
                  isActive ? 'scale-110' : 'hover:scale-110'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-rose animate-pulse" style={{ animationDuration: isActive ? '0ms' : '2.2s' }} />
              </button>

              {isActive && (
                <div className="absolute z-20 -translate-x-1/2 mt-2 w-44 card p-2.5 text-left animate-[fadeIn_0.15s_ease-out]">
                  <img src={product.images[0]} alt="" className="w-full h-24 object-cover rounded-lg mb-2" />
                  <p className="text-xs font-medium leading-snug mb-0.5 line-clamp-2">{product.name}</p>
                  <p className="text-xs text-plum/50 mb-2">
                    {product.onSale ? (
                      <>
                        <span className="text-rose-dark font-medium">{formatINR(product.salePrice)}</span>{' '}
                        <span className="line-through opacity-60">{formatINR(product.price)}</span>
                      </>
                    ) : (
                      formatINR(product.price)
                    )}
                  </p>
                  <button
                    onClick={() => addItem(product._id)}
                    className="w-full text-xs font-medium bg-plum text-blush rounded-pin py-1.5 hover:bg-rose-dark transition-colors"
                  >
                    Add to cart
                  </button>
                </div>
              )}
            </div>
          );
        })}

        <span className="absolute top-3 left-3 eyebrow bg-white/80 backdrop-blur-sm rounded-pin px-2.5 py-1 text-rose">
          {look.pins.length} pinned
        </span>
      </div>

      <div className="flex items-center gap-2 mt-3">
        {creator && <img src={creator.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />}
        <Link to={`/look/${look._id}`} className="text-sm font-medium hover:text-rose-dark transition-colors truncate">
          {look.title}
        </Link>
      </div>
      {creator && <p className="text-xs text-plum/45 ml-8">{creator.handle}</p>}
    </div>
  );
}
