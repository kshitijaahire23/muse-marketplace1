import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { categories } from '../data/mockData';
import { useCatalogStore } from '../store/catalogStore';
import { useAuthStore } from '../store/authStore';
import { validate, isBlank, isEmail, isPhone, isInstagramHandle, isUPI, isIFSC, isPAN } from '../utils/validation';

const steps = ['Shop details', 'Connect Instagram', 'Payouts'];

// Deterministic "profile" derived from the handle, so connecting isn't just
// a spinner that always says yes — it visibly reflects what was typed.
function hashHandle(handle) {
  let h = 0;
  for (let i = 0; i < handle.length; i++) h = (h * 31 + handle.charCodeAt(i)) >>> 0;
  return h;
}
function fakeInstagramProfile(handle) {
  const h = hashHandle(handle.toLowerCase());
  const followers = 1200 + (h % 38000);
  const posts = 40 + (h % 400);
  const isBusiness = h % 5 !== 0; // ~80% of the time, matches the "needs Business account" real requirement
  return { followers, posts, isBusiness };
}

export default function SellerOnboarding() {
  const location = useLocation();
  const prefill = location.state || {};
  const navigate = useNavigate();
  const addSeller = useCatalogStore((s) => s.addSeller);
  const login = useAuthStore((s) => s.login);

  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [finishing, setFinishing] = useState(false);

  // Step 0 — shop details
  const [shop, setShop] = useState({
    shopName: '',
    ownerName: prefill.name || '',
    email: prefill.email || '',
    phone: '',
    instagramHandle: '',
    city: '',
    state: '',
    category: '',
    description: '',
  });
  const [shopErrors, setShopErrors] = useState({});

  // Step 1 — Instagram connect
  const [igStatus, setIgStatus] = useState('idle'); // idle | connecting | connected | failed
  const [igProfile, setIgProfile] = useState(null);

  // Step 2 — payouts
  const [payoutMethod, setPayoutMethod] = useState('upi');
  const [upi, setUpi] = useState({ upiId: '' });
  const [bank, setBank] = useState({ accountHolder: '', accountNumber: '', confirmAccountNumber: '', ifsc: '', pan: '' });
  const [payoutErrors, setPayoutErrors] = useState({});

  const updateShop = (field, value) => setShop((s) => ({ ...s, [field]: value }));

  const submitShopDetails = (e) => {
    e.preventDefault();
    const errors = validate(shop, {
      shopName: (v) => (isBlank(v) ? 'Enter your shop name.' : null),
      ownerName: (v) => (isBlank(v) ? 'Enter the owner\'s full name.' : null),
      email: (v) => (isBlank(v) ? 'Enter a contact email.' : !isEmail(v) ? 'That email doesn\'t look right.' : null),
      phone: (v) => (isBlank(v) ? 'Enter a phone number.' : !isPhone(v) ? 'Enter a valid 10-digit Indian mobile number.' : null),
      instagramHandle: (v) => (isBlank(v) ? 'Enter your Instagram handle.' : !isInstagramHandle(v) ? 'Handles are letters, numbers, dots, or underscores only.' : null),
      city: (v) => (isBlank(v) ? 'Enter your city.' : null),
      state: (v) => (isBlank(v) ? 'Enter your state.' : null),
      category: (v) => (isBlank(v) ? 'Choose what you sell.' : null),
    });
    setShopErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setStep(1);
  };

  const connectInstagram = () => {
    // Real flow: redirect to GET /api/instagram/auth on the server, which
    // sends the seller to Instagram's actual OAuth dialog (requires a
    // Business or Creator account) and redirects back to
    // /api/instagram/callback. See server/routes/instagram.js. Simulated
    // here since there's no backend — but it verifies the handle format
    // and can genuinely fail, the same way the real Graph API would reject
    // a personal (non-Business) account.
    const handle = shop.instagramHandle.trim().replace(/^@/, '');
    if (!isInstagramHandle(handle)) {
      setIgStatus('failed');
      return;
    }
    setIgStatus('connecting');
    setTimeout(() => {
      const profile = fakeInstagramProfile(handle);
      if (!profile.isBusiness) {
        setIgStatus('failed');
        return;
      }
      setIgProfile(profile);
      setIgStatus('connected');
    }, 1300);
  };

  const submitPayouts = (e) => {
    e.preventDefault();
    let errors = {};
    if (payoutMethod === 'upi') {
      errors = validate(upi, {
        upiId: (v) => (isBlank(v) ? 'Enter your UPI ID.' : !isUPI(v) ? 'Enter a valid UPI ID, like name@bank.' : null),
      });
    } else {
      errors = validate(bank, {
        accountHolder: (v) => (isBlank(v) ? 'Enter the account holder\'s name.' : null),
        accountNumber: (v) => (isBlank(v) ? 'Enter your account number.' : !/^\d{9,18}$/.test(v.trim()) ? 'Account numbers are 9–18 digits.' : null),
        confirmAccountNumber: (v) => (v.trim() !== bank.accountNumber.trim() ? 'Account numbers don\'t match.' : null),
        ifsc: (v) => (isBlank(v) ? 'Enter your bank\'s IFSC code.' : !isIFSC(v) ? 'That doesn\'t look like a valid IFSC code.' : null),
        pan: (v) => (isBlank(v) ? 'Enter your PAN.' : !isPAN(v) ? 'That doesn\'t look like a valid PAN.' : null),
      });
    }
    setPayoutErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setFinishing(true);
    // Real flow: POST payout details to server/routes/sellers.js, which
    // creates the seller record and (in PAYOUT_MODE=route) kicks off their
    // Razorpay Linked Account KYC. Simulated here: we create the seller
    // record in the local catalog store instead, so the shop actually
    // shows up across the site — Shops directory, category pages, and
    // the seller's own dashboard.
    setTimeout(() => {
      const sellerId = `s${Date.now()}`;
      addSeller({
        _id: sellerId,
        shopName: shop.shopName.trim(),
        handle: `@${shop.instagramHandle.trim().replace(/^@/, '')}`,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(shop.shopName.trim())}&backgroundColor=F5A8C4`,
        category: shop.category,
        location: `${shop.city.trim()}, ${shop.state.trim()}`,
        igConnected: igStatus === 'connected',
        followers: igProfile ? `${(igProfile.followers / 1000).toFixed(1)}k` : '0',
        ownerName: shop.ownerName.trim(),
        ownerEmail: shop.email.trim().toLowerCase(),
        phone: shop.phone.trim(),
        description: shop.description.trim(),
        payout:
          payoutMethod === 'upi'
            ? { method: 'upi', upiId: upi.upiId.trim() }
            : { method: 'bank', accountHolder: bank.accountHolder.trim(), accountNumberLast4: bank.accountNumber.trim().slice(-4), ifsc: bank.ifsc.trim().toUpperCase(), pan: bank.pan.trim().toUpperCase() },
        balance: 0,
      });
      login({ name: shop.shopName.trim(), email: shop.email.trim(), role: 'seller', sellerId });
      setFinishing(false);
      setDone(true);
    }, 900);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <p className="eyebrow mb-3">Sell on Muse</p>
      <h1 className="font-display text-3xl mb-2">Bring your shop over</h1>
      <p className="text-plum/55 mb-10">Keep the exact look and voice of your Instagram page — just with a real cart and checkout attached.</p>

      {!done && (
        <div className="flex items-center gap-3 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-3 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-tag shrink-0 ${
                i <= step ? 'bg-rose text-white' : 'bg-petal-light text-plum/40'
              }`}>{i + 1}</div>
              <span className={`text-sm hidden sm:block ${i <= step ? 'text-plum' : 'text-plum/40'}`}>{s}</span>
              {i < steps.length - 1 && <div className="flex-1 h-px bg-plum/10" />}
            </div>
          ))}
        </div>
      )}

      {!done && step === 0 && (
        <form onSubmit={submitShopDetails} className="card p-6 space-y-4" noValidate>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <input placeholder="Shop name" value={shop.shopName} onChange={(e) => updateShop('shopName', e.target.value)} className={`field ${shopErrors.shopName ? 'field-error' : ''}`} />
              {shopErrors.shopName && <span className="field-error-msg">{shopErrors.shopName}</span>}
            </div>
            <div>
              <input placeholder="Owner's full name" value={shop.ownerName} onChange={(e) => updateShop('ownerName', e.target.value)} className={`field ${shopErrors.ownerName ? 'field-error' : ''}`} />
              {shopErrors.ownerName && <span className="field-error-msg">{shopErrors.ownerName}</span>}
            </div>
            <div>
              <input placeholder="Contact email" type="email" value={shop.email} onChange={(e) => updateShop('email', e.target.value)} className={`field ${shopErrors.email ? 'field-error' : ''}`} />
              {shopErrors.email && <span className="field-error-msg">{shopErrors.email}</span>}
            </div>
            <div>
              <input placeholder="Phone number" value={shop.phone} onChange={(e) => updateShop('phone', e.target.value)} className={`field ${shopErrors.phone ? 'field-error' : ''}`} />
              {shopErrors.phone && <span className="field-error-msg">{shopErrors.phone}</span>}
            </div>
            <div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-plum/40 text-sm">@</span>
                <input placeholder="instagram_handle" value={shop.instagramHandle} onChange={(e) => updateShop('instagramHandle', e.target.value)} className={`field pl-8 ${shopErrors.instagramHandle ? 'field-error' : ''}`} />
              </div>
              {shopErrors.instagramHandle && <span className="field-error-msg">{shopErrors.instagramHandle}</span>}
            </div>
            <div>
              <input placeholder="City" value={shop.city} onChange={(e) => updateShop('city', e.target.value)} className={`field ${shopErrors.city ? 'field-error' : ''}`} />
              {shopErrors.city && <span className="field-error-msg">{shopErrors.city}</span>}
            </div>
            <div>
              <input placeholder="State" value={shop.state} onChange={(e) => updateShop('state', e.target.value)} className={`field ${shopErrors.state ? 'field-error' : ''}`} />
              {shopErrors.state && <span className="field-error-msg">{shopErrors.state}</span>}
            </div>
            <div className="sm:col-span-2">
              <select value={shop.category} onChange={(e) => updateShop('category', e.target.value)} className={`field ${shopErrors.category ? 'field-error' : ''}`}>
                <option value="">What do you sell?</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              {shopErrors.category && <span className="field-error-msg">{shopErrors.category}</span>}
            </div>
            <div className="sm:col-span-2">
              <textarea
                placeholder="A line or two about your shop (optional)"
                value={shop.description}
                onChange={(e) => updateShop('description', e.target.value)}
                rows={3}
                className="field resize-none"
              />
            </div>
          </div>
          <button type="submit" className="btn-primary w-full">Continue</button>
        </form>
      )}

      {!done && step === 1 && (
        <div className="card p-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-petal to-rose mx-auto mb-5 flex items-center justify-center">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
            </svg>
          </div>

          {igStatus !== 'connected' && (
            <>
              <h2 className="font-display text-xl mb-2">Connect @{shop.instagramHandle.replace(/^@/, '')}</h2>
              <p className="text-sm text-plum/55 mb-6 max-w-sm mx-auto">
                We pull in your existing photos and reels so your Muse shop looks exactly like your feed — no re-uploading.
                Requires a Business or Creator account on Instagram.
              </p>

              {igStatus === 'failed' && (
                <div className="bg-bloom/10 border border-bloom/30 rounded-xl p-3 mb-4 text-left">
                  <p className="text-sm text-bloom-dark font-medium">Couldn't connect that account</p>
                  <p className="text-xs text-plum/55 mt-1">
                    @{shop.instagramHandle.replace(/^@/, '')} doesn't look like a Business or Creator account. Switch
                    it in the Instagram app under Settings → Account, then try again — or skip for now.
                  </p>
                </div>
              )}

              <button onClick={connectInstagram} disabled={igStatus === 'connecting'} className="btn-primary w-full mb-3 disabled:opacity-60">
                {igStatus === 'connecting' ? 'Connecting…' : igStatus === 'failed' ? 'Try again' : 'Connect Instagram'}
              </button>
              <button onClick={() => setStep(2)} className="text-sm text-plum/45 hover:text-plum">Skip for now</button>
            </>
          )}

          {igStatus === 'connected' && igProfile && (
            <>
              <h2 className="font-display text-xl mb-2">Instagram connected</h2>
              <div className="flex items-center justify-center gap-6 mb-6 text-sm">
                <div>
                  <p className="font-display text-lg">{igProfile.posts}</p>
                  <p className="text-plum/45 text-xs">posts</p>
                </div>
                <div>
                  <p className="font-display text-lg">{igProfile.followers.toLocaleString('en-IN')}</p>
                  <p className="text-plum/45 text-xs">followers</p>
                </div>
                <div>
                  <p className="font-display text-lg">Business</p>
                  <p className="text-plum/45 text-xs">account type</p>
                </div>
              </div>
              <p className="text-sm text-plum/55 mb-6">We found your latest posts — you'll pick which ones become shoppable looks next.</p>
              <button onClick={() => setStep(2)} className="btn-primary w-full">Continue</button>
            </>
          )}
        </div>
      )}

      {!done && step === 2 && (
        <form onSubmit={submitPayouts} className="card p-6" noValidate>
          <h2 className="font-display text-xl mb-2 text-center">Set up payouts</h2>
          <p className="text-sm text-plum/55 mb-6 max-w-sm mx-auto text-center">
            Muse pays you directly for your items — even when a customer checks out with other shops in the same order.
          </p>

          <div className="flex rounded-pin bg-petal-light p-1 mb-5">
            <button type="button" onClick={() => setPayoutMethod('upi')} className={`flex-1 text-sm font-medium rounded-pin py-2 transition-colors ${payoutMethod === 'upi' ? 'bg-white text-plum shadow-soft' : 'text-plum/55'}`}>UPI</button>
            <button type="button" onClick={() => setPayoutMethod('bank')} className={`flex-1 text-sm font-medium rounded-pin py-2 transition-colors ${payoutMethod === 'bank' ? 'bg-white text-plum shadow-soft' : 'text-plum/55'}`}>Bank transfer</button>
          </div>

          {payoutMethod === 'upi' ? (
            <div>
              <input
                placeholder="UPI ID — e.g. yourshop@okhdfcbank"
                value={upi.upiId}
                onChange={(e) => setUpi({ upiId: e.target.value })}
                className={`field ${payoutErrors.upiId ? 'field-error' : ''}`}
              />
              {payoutErrors.upiId && <span className="field-error-msg">{payoutErrors.upiId}</span>}
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <input placeholder="Account holder name" value={bank.accountHolder} onChange={(e) => setBank({ ...bank, accountHolder: e.target.value })} className={`field ${payoutErrors.accountHolder ? 'field-error' : ''}`} />
                {payoutErrors.accountHolder && <span className="field-error-msg">{payoutErrors.accountHolder}</span>}
              </div>
              <div>
                <input placeholder="Account number" value={bank.accountNumber} onChange={(e) => setBank({ ...bank, accountNumber: e.target.value })} className={`field ${payoutErrors.accountNumber ? 'field-error' : ''}`} />
                {payoutErrors.accountNumber && <span className="field-error-msg">{payoutErrors.accountNumber}</span>}
              </div>
              <div>
                <input placeholder="Confirm account number" value={bank.confirmAccountNumber} onChange={(e) => setBank({ ...bank, confirmAccountNumber: e.target.value })} className={`field ${payoutErrors.confirmAccountNumber ? 'field-error' : ''}`} />
                {payoutErrors.confirmAccountNumber && <span className="field-error-msg">{payoutErrors.confirmAccountNumber}</span>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input placeholder="IFSC code" value={bank.ifsc} onChange={(e) => setBank({ ...bank, ifsc: e.target.value.toUpperCase() })} className={`field ${payoutErrors.ifsc ? 'field-error' : ''}`} />
                  {payoutErrors.ifsc && <span className="field-error-msg">{payoutErrors.ifsc}</span>}
                </div>
                <div>
                  <input placeholder="PAN" value={bank.pan} onChange={(e) => setBank({ ...bank, pan: e.target.value.toUpperCase() })} className={`field ${payoutErrors.pan ? 'field-error' : ''}`} />
                  {payoutErrors.pan && <span className="field-error-msg">{payoutErrors.pan}</span>}
                </div>
              </div>
            </div>
          )}

          <button type="submit" disabled={finishing} className="btn-primary w-full mt-5 disabled:opacity-60">
            {finishing ? 'Setting up…' : 'Finish setup'}
          </button>
          <p className="text-xs text-plum/40 mt-3 text-center">Powered by Razorpay Route — you'll verify your identity in Razorpay's secure flow.</p>
        </form>
      )}

      {done && (
        <div className="card p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-petal-light flex items-center justify-center mx-auto mb-5">
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="#D6407C" strokeWidth="2" fill="none">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="font-display text-2xl mb-2">Your shop is live on Muse</h2>
          <p className="text-sm text-plum/55 mb-8 max-w-sm mx-auto leading-relaxed">
            {igStatus === 'connected'
              ? "We're pulling in your latest Instagram posts now — pick which ones to turn into shoppable looks from your dashboard."
              : "You skipped Instagram for now — you can connect it any time from your dashboard to import your posts."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="btn-primary">Go to your dashboard</button>
            <Link to="/" className="btn-secondary">Back to Discover</Link>
          </div>
        </div>
      )}
    </div>
  );
}
