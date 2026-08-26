import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { isBlank, isEmail } from '../utils/validation';

export default function Signup() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [role, setRole] = useState('buyer');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (isBlank(name)) nextErrors.name = 'Enter your full name.';
    if (isBlank(email)) nextErrors.email = 'Enter your email.';
    else if (!isEmail(email)) nextErrors.email = 'That email doesn\'t look right.';
    if (isBlank(password)) nextErrors.password = 'Create a password.';
    else if (password.length < 6) nextErrors.password = 'Use at least 6 characters.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (role === 'seller') {
      // Hand off to onboarding — that's where the actual shop record gets
      // created (see SellerOnboarding.jsx). We just remember the name/email
      // they typed here so onboarding can prefill it.
      navigate('/sell', { state: { name: name.trim(), email: email.trim() } });
      return;
    }

    // Real flow: POST /api/auth/signup (server/routes/auth.js) -> JWT
    // stored client-side. Simulated here since there's no backend yet.
    login({ name: name.trim(), email: email.trim(), role: 'buyer' });
    navigate('/');
  };

  return (
    <div className="max-w-sm mx-auto px-6 py-24">
      <p className="eyebrow text-center mb-3">Two kinds of people on Muse</p>
      <div className="flex rounded-pin bg-petal-light p-1 mb-8">
        <button
          type="button"
          onClick={() => setRole('buyer')}
          className={`flex-1 text-sm font-medium rounded-pin py-2 transition-colors ${role === 'buyer' ? 'bg-white text-plum shadow-soft' : 'text-plum/55'}`}
        >
          I'm shopping
        </button>
        <button
          type="button"
          onClick={() => setRole('seller')}
          className={`flex-1 text-sm font-medium rounded-pin py-2 transition-colors ${role === 'seller' ? 'bg-white text-plum shadow-soft' : 'text-plum/55'}`}
        >
          I'm selling
        </button>
      </div>

      <h1 className="font-display text-2xl mb-1 text-center">
        {role === 'buyer' ? 'Create your account' : "Let's set up your shop"}
      </h1>
      <p className="text-plum/50 text-sm text-center mb-8">
        {role === 'buyer'
          ? 'One login, every shop on Muse — check out once no matter how many sellers you buy from.'
          : "You'll add shop details, connect Instagram, and set up payouts on the next screen."}
      </p>

      <form className="space-y-3" onSubmit={handleSubmit} noValidate>
        <div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" type="text" className={`field ${errors.name ? 'field-error' : ''}`} />
          {errors.name && <span className="field-error-msg">{errors.name}</span>}
        </div>
        <div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" className={`field ${errors.email ? 'field-error' : ''}`} />
          {errors.email && <span className="field-error-msg">{errors.email}</span>}
        </div>
        <div>
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" className={`field ${errors.password ? 'field-error' : ''}`} />
          {errors.password && <span className="field-error-msg">{errors.password}</span>}
        </div>
        <button className="btn-primary w-full">
          {role === 'buyer' ? 'Create account' : 'Continue to shop setup →'}
        </button>
      </form>
      <p className="text-xs text-plum/40 text-center mt-6">
        Already have an account?{' '}
        <Link to={role === 'buyer' ? '/login' : '/login?as=seller'} className="text-rose hover:text-rose-dark">
          Log in
        </Link>
      </p>
    </div>
  );
}
