import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useCatalogStore } from '../store/catalogStore';
import { isBlank, isEmail } from '../utils/validation';

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const login = useAuthStore((s) => s.login);
  const sellers = useCatalogStore((s) => s.sellers);
  const [role, setRole] = useState(searchParams.get('as') === 'seller' ? 'seller' : 'buyer');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (isBlank(email)) nextErrors.email = 'Enter your email.';
    else if (!isEmail(email)) nextErrors.email = 'That email doesn\'t look right.';
    if (isBlank(password)) nextErrors.password = 'Enter your password.';
    else if (password.length < 6) nextErrors.password = 'Password should be at least 6 characters.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Real flow: POST /api/auth/login (server/routes/auth.js) -> JWT stored
    // client-side. There's no backend wired up yet, so this simulates a
    // session using whatever name/shop is on file for the email — falling
    // back to the email's own local-part so the header still greets you
    // by a real name instead of staying anonymous.
    const derivedName = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    if (role === 'seller') {
      const matchedShop = sellers.find((s) => s.ownerEmail === email.trim().toLowerCase());
      login({
        name: matchedShop ? matchedShop.shopName : derivedName,
        email: email.trim(),
        role: 'seller',
        sellerId: matchedShop?._id || null,
      });
      navigate(matchedShop ? '/dashboard' : '/sell');
    } else {
      login({ name: derivedName, email: email.trim(), role: 'buyer' });
      navigate('/');
    }
  };

  return (
    <div className="max-w-sm mx-auto px-6 py-24">
      <div className="flex rounded-pin bg-petal-light p-1 mb-8">
        <button
          type="button"
          onClick={() => setRole('buyer')}
          className={`flex-1 text-sm font-medium rounded-pin py-2 transition-colors ${role === 'buyer' ? 'bg-white text-plum shadow-soft' : 'text-plum/55'}`}
        >
          Shopping
        </button>
        <button
          type="button"
          onClick={() => setRole('seller')}
          className={`flex-1 text-sm font-medium rounded-pin py-2 transition-colors ${role === 'seller' ? 'bg-white text-plum shadow-soft' : 'text-plum/55'}`}
        >
          Selling
        </button>
      </div>

      <h1 className="font-display text-2xl mb-1 text-center">Welcome back</h1>
      <p className="text-plum/50 text-sm text-center mb-8">
        {role === 'buyer'
          ? 'Log in to check out faster and track orders across shops.'
          : 'Log in to manage your shop, orders, and payouts.'}
      </p>
      <form className="space-y-3" onSubmit={handleSubmit} noValidate>
        <div>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            className={`field ${errors.email ? 'field-error' : ''}`}
          />
          {errors.email && <span className="field-error-msg">{errors.email}</span>}
        </div>
        <div>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className={`field ${errors.password ? 'field-error' : ''}`}
          />
          {errors.password && <span className="field-error-msg">{errors.password}</span>}
        </div>
        <button className="btn-primary w-full">Log in</button>
      </form>
      <p className="text-xs text-plum/40 text-center mt-6">
        New here?{' '}
        {role === 'buyer' ? (
          <Link to="/signup" className="text-rose hover:text-rose-dark">Create a shopping account</Link>
        ) : (
          <Link to="/sell" className="text-rose hover:text-rose-dark">Start selling</Link>
        )}
      </p>
    </div>
  );
}
