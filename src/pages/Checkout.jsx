import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { useCartStore } from '../store/cartStore';
import { validate, isBlank, isPhone, isPincode, isUPI, isCardNumber, isExpiry, isCVC } from '../utils/validation';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

export default function Checkout() {
  const groups = useCartStore((s) => s.groupedBySeller());
  const total = useCartStore((s) => s.total());
  const clear = useCartStore((s) => s.clear);
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  const [shipping_, setShipping_] = useState({ fullName: '', phone: '', address: '', city: '', pincode: '' });
  const [shipErrors, setShipErrors] = useState({});
  const updateShip = (f, v) => setShipping_((s) => ({ ...s, [f]: v }));

  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [payErrors, setPayErrors] = useState({});

  const shipping = 0; // free shipping in demo — surfaced explicitly so total isn't a mystery
  const grandTotal = total + shipping;
  const upiUri = `upi://pay?pa=muse@upi&pn=Muse&am=${grandTotal}&cu=INR&tn=${encodeURIComponent('Muse order')}`;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    const nextShipErrors = validate(shipping_, {
      fullName: (v) => (isBlank(v) ? 'Enter your full name.' : null),
      phone: (v) => (isBlank(v) ? 'Enter a phone number.' : !isPhone(v) ? 'Enter a valid 10-digit mobile number.' : null),
      address: (v) => (isBlank(v) ? 'Enter your address.' : null),
      city: (v) => (isBlank(v) ? 'Enter your city.' : null),
      pincode: (v) => (isBlank(v) ? 'Enter your PIN code.' : !isPincode(v) ? 'PIN codes are 6 digits.' : null),
    });

    let nextPayErrors = {};
    if (method === 'upi') {
      nextPayErrors = validate({ upiId }, {
        upiId: (v) => (isBlank(v) ? 'Enter your UPI ID.' : !isUPI(v) ? 'Enter a valid UPI ID, like name@bank.' : null),
      });
    } else if (method === 'card') {
      nextPayErrors = validate(card, {
        number: (v) => (isBlank(v) ? 'Enter your card number.' : !isCardNumber(v) ? 'Enter a valid card number.' : null),
        expiry: (v) => (isBlank(v) ? 'Enter the expiry.' : !isExpiry(v) ? 'Use MM/YY, and it can\'t be expired.' : null),
        cvc: (v) => (isBlank(v) ? 'Enter the CVC.' : !isCVC(v) ? 'CVC is 3 or 4 digits.' : null),
        name: (v) => (isBlank(v) ? 'Enter the name on the card.' : null),
      });
    }

    setShipErrors(nextShipErrors);
    setPayErrors(nextPayErrors);
    if (Object.keys(nextShipErrors).length > 0 || Object.keys(nextPayErrors).length > 0) return;

    setPlacing(true);
    // Real flow once the backend is wired up (see server/routes/checkout.js):
    //   1. POST /api/checkout with the cart -> returns { razorpayOrderId, razorpayKeyId, amount }
    //   2. Open Razorpay's Checkout.js widget against that order id — for
    //      UPI specifically, Razorpay renders the same kind of intent QR
    //      you see below, but tied to a real, verified order.
    //   3. Actual payout to each seller happens server-side on the
    //      `payment.captured` webhook (server/routes/webhooks.js), not
    //      here — that's what lets PAYOUT_MODE switch between manual and
    //      Route without touching this page at all.
    await new Promise((r) => setTimeout(r, 1200));
    clear();
    navigate('/order-confirmed');
  };

  if (groups.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-6 py-24 text-center">
        <p className="font-display text-2xl mb-4">Your cart is empty</p>
        <button onClick={() => navigate('/')} className="btn-primary">Browse looks</button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="mb-8">
        <p className="eyebrow mb-2">Secure checkout</p>
        <h1 className="font-display text-3xl mb-1">Checkout</h1>
        <p className="text-plum/50">
          One payment, split automatically between {groups.length} independent shop{groups.length > 1 ? 's' : ''} — each ships your items separately.
        </p>
      </div>

      <div className="flex items-center gap-3 mb-10 text-sm">
        <div className="flex items-center gap-2 text-plum">
          <span className="w-6 h-6 rounded-full bg-plum text-blush flex items-center justify-center text-xs font-tag">1</span>
          <span className="font-medium">Cart</span>
        </div>
        <div className="flex-1 h-px bg-plum/15 max-w-16" />
        <div className="flex items-center gap-2 text-plum">
          <span className="w-6 h-6 rounded-full bg-rose text-white flex items-center justify-center text-xs font-tag">2</span>
          <span className="font-medium">Shipping &amp; payment</span>
        </div>
        <div className="flex-1 h-px bg-plum/15 max-w-16" />
        <div className="flex items-center gap-2 text-plum/40">
          <span className="w-6 h-6 rounded-full border border-plum/25 flex items-center justify-center text-xs font-tag">3</span>
          <span>Confirmed</span>
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr,360px] gap-10">
        <form onSubmit={handlePlaceOrder} noValidate className="space-y-8">
          <div className="card p-6 space-y-4">
            <h2 className="eyebrow">Shipping to</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input placeholder="Full name" value={shipping_.fullName} onChange={(e) => updateShip('fullName', e.target.value)} className={`field ${shipErrors.fullName ? 'field-error' : ''}`} />
                {shipErrors.fullName && <span className="field-error-msg">{shipErrors.fullName}</span>}
              </div>
              <div>
                <input placeholder="Phone number" value={shipping_.phone} onChange={(e) => updateShip('phone', e.target.value)} className={`field ${shipErrors.phone ? 'field-error' : ''}`} />
                {shipErrors.phone && <span className="field-error-msg">{shipErrors.phone}</span>}
              </div>
              <div className="sm:col-span-2">
                <input placeholder="Address line" value={shipping_.address} onChange={(e) => updateShip('address', e.target.value)} className={`field ${shipErrors.address ? 'field-error' : ''}`} />
                {shipErrors.address && <span className="field-error-msg">{shipErrors.address}</span>}
              </div>
              <div>
                <input placeholder="City" value={shipping_.city} onChange={(e) => updateShip('city', e.target.value)} className={`field ${shipErrors.city ? 'field-error' : ''}`} />
                {shipErrors.city && <span className="field-error-msg">{shipErrors.city}</span>}
              </div>
              <div>
                <input placeholder="PIN code" value={shipping_.pincode} onChange={(e) => updateShip('pincode', e.target.value)} className={`field ${shipErrors.pincode ? 'field-error' : ''}`} />
                {shipErrors.pincode && <span className="field-error-msg">{shipErrors.pincode}</span>}
              </div>
            </div>
          </div>

          <div className="card p-6 space-y-4">
            <h2 className="eyebrow">Payment method</h2>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'upi', label: 'UPI' },
                { id: 'card', label: 'Card' },
                { id: 'netbanking', label: 'Netbanking' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`px-4 py-2 rounded-pin text-sm font-medium transition-colors ${
                    method === m.id ? 'bg-rose text-white' : 'bg-petal-light text-plum/60 hover:bg-petal'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {method === 'upi' && (
              <div className="grid sm:grid-cols-[1fr,auto] gap-5 items-start pt-1">
                <div>
                  <input placeholder="Your UPI ID — e.g. you@okhdfcbank" value={upiId} onChange={(e) => setUpiId(e.target.value)} className={`field ${payErrors.upiId ? 'field-error' : ''}`} />
                  {payErrors.upiId && <span className="field-error-msg">{payErrors.upiId}</span>}
                  <a
                    href={upiUri}
                    className="inline-block text-xs text-rose hover:text-rose-dark mt-2"
                  >
                    Or open directly in your UPI app →
                  </a>
                </div>
                <div className="bg-petal-light/60 rounded-xl p-3 text-center shrink-0">
                  <QRCodeSVG value={upiUri} size={100} bgColor="#ffffff" fgColor="#341F29" />
                  <p className="text-[10px] text-plum/40 mt-2 max-w-[100px]">Scan to pay {formatINR(grandTotal)}</p>
                </div>
              </div>
            )}

            {method === 'card' && (
              <div className="space-y-3 pt-1">
                <div>
                  <input placeholder="Card number" inputMode="numeric" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d\s]/g, '') })} className={`field ${payErrors.number ? 'field-error' : ''}`} />
                  {payErrors.number && <span className="field-error-msg">{payErrors.number}</span>}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <input placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} className={`field ${payErrors.expiry ? 'field-error' : ''}`} />
                    {payErrors.expiry && <span className="field-error-msg">{payErrors.expiry}</span>}
                  </div>
                  <div className="col-span-1">
                    <input placeholder="CVC" inputMode="numeric" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, '') })} className={`field ${payErrors.cvc ? 'field-error' : ''}`} />
                    {payErrors.cvc && <span className="field-error-msg">{payErrors.cvc}</span>}
                  </div>
                  <div className="col-span-1">
                    <input placeholder="Name on card" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className={`field ${payErrors.name ? 'field-error' : ''}`} />
                    {payErrors.name && <span className="field-error-msg">{payErrors.name}</span>}
                  </div>
                </div>
              </div>
            )}

            {method === 'netbanking' && (
              <select className="field">
                <option>Select your bank</option>
                <option>State Bank of India</option>
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
              </select>
            )}

            <div className="flex items-center gap-2 pt-2 text-xs text-plum/45">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="1.8">
                <rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" />
              </svg>
              256-bit encrypted · secured by Razorpay
            </div>
            <p className="text-xs text-plum/35">Demo checkout — the fields above are genuinely validated, but wire this to Razorpay Checkout.js once the backend is connected (see README) to actually move money.</p>
          </div>

          <button type="submit" disabled={placing} className="btn-primary w-full disabled:opacity-60">
            {placing ? 'Placing order…' : `Pay ${formatINR(grandTotal)} securely`}
          </button>
          <p className="text-xs text-plum/40 text-center -mt-4">
            By placing this order you agree each shop fulfills its own items independently.
          </p>
        </form>

        <aside className="card p-6 h-fit sticky top-28">
          <h2 className="font-display text-lg mb-4">You're buying from</h2>
          <div className="space-y-4 mb-6">
            {groups.map((g) => (
              <div key={g.seller._id} className="flex items-center gap-3">
                <img src={g.seller.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{g.seller.shopName}</p>
                  <p className="text-xs text-plum/40">{g.lines.length} item{g.lines.length > 1 ? 's' : ''} · ships separately</p>
                </div>
                <span className="text-sm font-tag">{formatINR(g.subtotal)}</span>
              </div>
            ))}
          </div>
          <div className="h-px bg-plum/10 mb-4" />
          <div className="space-y-2 text-sm text-plum/60 mb-4">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(total)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span></div>
          </div>
          <div className="h-px bg-plum/10 mb-4" />
          <div className="flex justify-between font-display text-lg mb-5">
            <span>Total</span><span>{formatINR(grandTotal)}</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-plum/45 leading-relaxed">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D6407C" strokeWidth="2" className="shrink-0 mt-0.5"><path d="M12 22s8-4.5 8-11V5l-8-3-8 3v6c0 6.5 8 11 8 11Z" strokeLinejoin="round" /></svg>
            Every seller on Muse is manually verified before their shop goes live.
          </div>
        </aside>
      </div>
    </div>
  );
}
