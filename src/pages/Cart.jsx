import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function Cart() {
  const groups = useCartStore((s) => s.groupedBySeller());
  const total = useCartStore((s) => s.total());
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="max-w-4xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl mb-2">Your cart</h1>
      <p className="text-plum/50 mb-10">
        {groups.length === 0 ? 'Empty for now.' : `${groups.length} shop${groups.length > 1 ? 's' : ''} · one checkout`}
      </p>

      {groups.length === 0 ? (
        <div className="card p-14 text-center">
          <p className="font-display text-xl mb-4">Nothing pinned yet</p>
          <Link to="/" className="btn-primary">Browse looks</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-[1fr,320px] gap-8 items-start">
          <div className="space-y-6">
            {groups.map((g) => (
              <div key={g.seller._id} className="card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <img src={g.seller.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-medium">{g.seller.shopName}</p>
                    <p className="text-xs text-plum/40">{g.seller.handle}</p>
                  </div>
                  <span className="eyebrow ml-auto">{formatINR(g.subtotal)}</span>
                </div>
                <div className="space-y-4">
                  {g.lines.map(({ product, qty, lineTotal }) => (
                    <div key={product._id} className="flex gap-4 items-center">
                      <img src={product.images[0]} alt="" className="w-16 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{product.name}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQty(product._id, qty - 1)} className="w-7 h-7 rounded-full border border-plum/15 hover:bg-petal-light">−</button>
                          <span className="text-sm w-5 text-center">{qty}</span>
                          <button onClick={() => updateQty(product._id, qty + 1)} className="w-7 h-7 rounded-full border border-plum/15 hover:bg-petal-light">+</button>
                        </div>
                      </div>
                      <span className="text-sm font-tag">{formatINR(lineTotal)}</span>
                      <button onClick={() => removeItem(product._id)} className="text-xs text-plum/40 hover:text-rose-dark">Remove</button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card p-6 sticky top-28">
            <h2 className="font-display text-lg mb-4">Order summary</h2>
            <div className="flex justify-between text-sm text-plum/60 mb-2">
              <span>Subtotal</span><span>{formatINR(total)}</span>
            </div>
            <div className="flex justify-between text-sm text-plum/60 mb-4">
              <span>Shipping</span><span>Calculated at checkout</span>
            </div>
            <div className="h-px bg-plum/10 mb-4" />
            <div className="flex justify-between font-display text-lg mb-6">
              <span>Total</span><span>{formatINR(total)}</span>
            </div>
            <Link to="/checkout" className="btn-primary w-full">Checkout once →</Link>
          </div>
        </div>
      )}
    </div>
  );
}
