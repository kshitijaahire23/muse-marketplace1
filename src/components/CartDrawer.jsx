import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const groups = useCartStore((s) => s.groupedBySeller());
  const total = useCartStore((s) => s.total());
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <>
      <div
        className={`fixed inset-0 bg-plum/30 backdrop-blur-[2px] z-50 transition-opacity ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-blush z-50 shadow-soft transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-plum/8 shrink-0">
          <h2 className="font-display text-xl">Your cart</h2>
          <button onClick={closeCart} aria-label="Close cart" className="w-9 h-9 rounded-full hover:bg-petal-light flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" stroke="#3D2C33" strokeWidth="1.8"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
          </button>
        </div>

        {groups.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-10 text-center gap-3">
            <p className="font-display text-lg text-plum/70">Nothing pinned yet</p>
            <p className="text-sm text-plum/50">Tap any product pin on a look to start building your outfit.</p>
            <Link to="/" onClick={closeCart} className="btn-secondary mt-2">Browse looks</Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {groups.map((g) => (
                <div key={g.seller._id} className="card p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <img src={g.seller.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
                    <span className="text-sm font-medium">{g.seller.shopName}</span>
                    <span className="eyebrow ml-auto">Ships separately</span>
                  </div>
                  <div className="space-y-3">
                    {g.lines.map(({ product, qty, lineTotal }) => (
                      <div key={product._id} className="flex gap-3">
                        <img src={product.images[0]} alt={product.name} className="w-16 h-20 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{product.name}</p>
                          <p className="text-sm text-plum/50 mb-2">{formatINR(product.lineTotal ? product.lineTotal : product.price)}</p>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQty(product._id, qty - 1)}
                              className="w-6 h-6 rounded-full border border-plum/15 text-xs hover:bg-petal-light"
                            >−</button>
                            <span className="text-xs w-4 text-center">{qty}</span>
                            <button
                              onClick={() => updateQty(product._id, qty + 1)}
                              className="w-6 h-6 rounded-full border border-plum/15 text-xs hover:bg-petal-light"
                            >+</button>
                            <button
                              onClick={() => removeItem(product._id)}
                              className="ml-auto text-xs text-plum/40 hover:text-rose-dark"
                            >Remove</button>
                          </div>
                        </div>
                        <span className="text-sm font-tag shrink-0">{formatINR(lineTotal)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-5 border-t border-plum/8 shrink-0">
              <div className="flex items-center justify-between mb-1 text-sm text-plum/60">
                <span>{groups.length} shop{groups.length > 1 ? 's' : ''}, one checkout</span>
              </div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-lg">Total</span>
                <span className="font-display text-lg">{formatINR(total)}</span>
              </div>
              <Link to="/checkout" onClick={closeCart} className="btn-primary w-full">
                Checkout once →
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
