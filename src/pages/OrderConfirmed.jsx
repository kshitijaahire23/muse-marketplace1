import { Link } from 'react-router-dom';

export default function OrderConfirmed() {
  return (
    <div className="max-w-lg mx-auto px-6 py-28 text-center">
      <div className="w-16 h-16 rounded-full bg-petal-light flex items-center justify-center mx-auto mb-6">
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="#E1729A" strokeWidth="2" fill="none">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="font-display text-3xl mb-3">Order placed</h1>
      <p className="text-plum/55 mb-10 leading-relaxed">
        Each shop packs and ships your items separately, so pieces may arrive on different days —
        we'll keep you posted on every parcel.
      </p>
      <Link to="/" className="btn-primary">Back to Discover</Link>
    </div>
  );
}
