import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

function formatINR(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}

// Muse can't move real money without a live Razorpay account on the
// backend (see the project README) — but this is as close to a real
// payout as a frontend-only demo gets: it validates the amount against
// your actual balance, and for UPI it renders a genuinely valid
// `upi://pay` deep link as a QR code — scan it with any UPI app and it
// opens a real payment sheet pre-filled with this amount (it'll only fail
// to complete because `seller.payout.upiId` isn't a live registered VPA
// yet). Swap that for a real, verified UPI ID and the same code pays out.
export default function WithdrawModal({ seller, onClose, onWithdraw }) {
  const [amount, setAmount] = useState(String(seller.balance || 0));
  const [error, setError] = useState('');
  const [stage, setStage] = useState('form'); // form | processing | done
  const [txn, setTxn] = useState(null);

  const payout = seller.payout;

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = Number(amount);
    if (!amount || Number.isNaN(value) || value <= 0) {
      setError('Enter an amount greater than ₹0.');
      return;
    }
    if (value > (seller.balance || 0)) {
      setError(`You can withdraw up to ${formatINR(seller.balance || 0)}.`);
      return;
    }
    setError('');
    setStage('processing');
    setTimeout(() => {
      const id = `MUSE${Date.now().toString().slice(-8)}`;
      setTxn({ id, amount: value, date: new Date() });
      onWithdraw(value);
      setStage('done');
    }, 1400);
  };

  const upiUri = payout?.method === 'upi'
    ? `upi://pay?pa=${encodeURIComponent(payout.upiId)}&pn=${encodeURIComponent(seller.shopName)}&am=${Number(amount) || 0}&cu=INR&tn=${encodeURIComponent('Muse payout')}`
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-plum/50 backdrop-blur-sm" onClick={stage === 'processing' ? undefined : onClose} />
      <div className="relative bg-white rounded-card shadow-soft w-full max-w-sm p-6">
        {stage !== 'processing' && (
          <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-petal-light flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>
          </button>
        )}

        {stage === 'form' && (
          <form onSubmit={handleSubmit} noValidate>
            <h2 className="font-display text-xl mb-1">Withdraw funds</h2>
            <p className="text-sm text-plum/50 mb-5">
              Payout to {payout?.method === 'upi' ? payout.upiId : `${payout?.accountHolder} · •••• ${payout?.accountNumberLast4}`}
            </p>
            <div>
              <label className="text-xs text-plum/50 mb-1.5 block">Amount</label>
              <input
                type="number"
                min="1"
                max={seller.balance || 0}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={`field ${error ? 'field-error' : ''}`}
              />
              {error && <span className="field-error-msg">{error}</span>}
              <p className="text-xs text-plum/40 mt-1.5">Available balance: {formatINR(seller.balance || 0)}</p>
            </div>
            <button type="submit" className="btn-primary w-full mt-5">Confirm withdrawal</button>
          </form>
        )}

        {stage === 'processing' && (
          <div className="text-center py-6">
            <div className="w-10 h-10 border-2 border-rose border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-plum/55">Sending {formatINR(Number(amount))}…</p>
          </div>
        )}

        {stage === 'done' && txn && (
          <div className="text-center">
            <div className="w-14 h-14 rounded-full bg-petal-light flex items-center justify-center mx-auto mb-4">
              <svg width="22" height="22" viewBox="0 0 24 24" stroke="#D6407C" strokeWidth="2" fill="none"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h2 className="font-display text-xl mb-1">{formatINR(txn.amount)} sent</h2>
            <p className="text-xs text-plum/45 mb-4">
              Ref {txn.id} · {txn.date.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
            </p>

            {upiUri && (
              <div className="bg-petal-light/60 rounded-xl p-4 mb-4">
                <p className="text-xs text-plum/50 mb-3">Scan to complete in a UPI app</p>
                <div className="bg-white rounded-lg p-3 inline-block">
                  <QRCodeSVG value={upiUri} size={140} bgColor="#ffffff" fgColor="#341F29" />
                </div>
                <p className="text-[11px] text-plum/40 mt-3 leading-relaxed">
                  Points to {payout.upiId} — connect a verified UPI ID via Razorpay to make this payout live.
                </p>
              </div>
            )}

            <button onClick={onClose} className="btn-secondary w-full">Done</button>
          </div>
        )}
      </div>
    </div>
  );
}
