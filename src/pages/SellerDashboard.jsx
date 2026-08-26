import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCatalogStore } from '../store/catalogStore';
import { useAuthStore } from '../store/authStore';
import AddProductModal from '../components/AddProductModal';
import WithdrawModal from '../components/WithdrawModal';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function SellerDashboard() {
  const user = useAuthStore((s) => s.user);
  const sellers = useCatalogStore((s) => s.sellers);
  const products = useCatalogStore((s) => s.products);
  const removeProduct = useCatalogStore((s) => s.removeProduct);
  const updateSeller = useCatalogStore((s) => s.updateSeller);

  const [addOpen, setAddOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);

  if (!user || user.role !== 'seller') {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <p className="font-display text-2xl mb-3">This is for sellers</p>
        <p className="text-sm text-plum/50 mb-6">Log in with a seller account, or set up your shop, to see your dashboard.</p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/login?as=seller" className="btn-secondary">Seller log in</Link>
          <Link to="/sell" className="btn-primary">Set up shop</Link>
        </div>
      </div>
    );
  }

  const seller = sellers.find((s) => s._id === user.sellerId);
  if (!seller) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <p className="font-display text-2xl mb-3">We can't find that shop</p>
        <Link to="/sell" className="btn-primary">Set up your shop</Link>
      </div>
    );
  }

  const myProducts = products.filter((p) => p.sellerId === seller._id);
  const stats = [
    { label: 'Products listed', value: String(myProducts.length) },
    { label: 'Available balance', value: formatINR(seller.balance || 0) },
    { label: 'Payout method', value: seller.payout?.method === 'upi' ? 'UPI' : seller.payout?.method === 'bank' ? 'Bank transfer' : 'Not set up' },
  ];

  const simulateSale = () => {
    // Demo helper: since there's no live checkout hitting a real payment
    // gateway yet, this is how the dashboard gets a non-zero balance to
    // actually withdraw — every real sale would credit it the same way
    // once payment.captured fires from the backend webhook.
    updateSeller(seller._id, { balance: (seller.balance || 0) + 1499 });
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="flex items-center gap-4 mb-10">
        <img src={seller.avatar} alt="" className="w-16 h-16 rounded-full object-cover" />
        <div>
          <h1 className="font-display text-2xl">{seller.shopName}</h1>
          <p className="text-sm text-plum/45">{seller.handle} · {seller.igConnected ? 'Instagram connected' : 'Instagram not connected'}</p>
        </div>
        <span className="ml-auto eyebrow bg-petal-light rounded-pin px-3 py-1.5">{seller.category}</span>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-xs text-plum/45 mb-2">{s.label}</p>
            <p className="font-display text-2xl">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-10">
        <button
          onClick={() => setWithdrawOpen(true)}
          disabled={!seller.payout || !seller.balance}
          className="btn-primary disabled:opacity-40"
        >
          Withdraw funds
        </button>
        {!seller.balance && (
          <button onClick={simulateSale} className="text-xs text-plum/40 hover:text-plum/60 underline underline-offset-2">
            (demo) simulate a sale to add balance
          </button>
        )}
        {!seller.payout && (
          <span className="text-xs text-bloom-dark">Finish setting up payouts to withdraw — contact support to update payout details.</span>
        )}
      </div>

      <div className="flex items-baseline justify-between mb-4">
        <h2 className="font-display text-xl">Your products</h2>
        <button onClick={() => setAddOpen(true)} className="btn-secondary text-sm px-4 py-2">+ Add product</button>
      </div>

      {myProducts.length === 0 ? (
        <div className="card p-14 text-center">
          <p className="font-display text-lg mb-2">Nothing listed yet</p>
          <p className="text-sm text-plum/50 mb-5">Add your first piece — it'll show up here, on your shop page, and in category browsing.</p>
          <button onClick={() => setAddOpen(true)} className="btn-primary">+ Add product</button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-3 gap-4">
          {myProducts.map((p) => (
            <div key={p._id} className="card overflow-hidden group relative">
              <img src={p.images[0]} alt={p.name} className="w-full aspect-[4/5] object-cover" />
              <button
                onClick={() => removeProduct(p._id)}
                aria-label={`Remove ${p.name}`}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
              </button>
              <div className="p-3">
                <p className="text-sm font-medium truncate">{p.name}</p>
                <p className="text-xs text-plum/45">
                  {p.onSale ? <>{formatINR(p.salePrice)} <span className="line-through opacity-60">{formatINR(p.price)}</span></> : formatINR(p.price)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {addOpen && <AddProductModal sellerId={seller._id} onClose={() => setAddOpen(false)} />}
      {withdrawOpen && (
        <WithdrawModal
          seller={seller}
          onClose={() => setWithdrawOpen(false)}
          onWithdraw={(amount) => updateSeller(seller._id, { balance: (seller.balance || 0) - amount })}
        />
      )}
    </div>
  );
}
