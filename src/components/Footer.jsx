import { Link } from 'react-router-dom';
import { categories } from '../data/mockData';

const socials = [
  { label: 'Instagram', href: 'https://instagram.com', icon: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></> },
  { label: 'Pinterest', href: 'https://pinterest.com', icon: <><circle cx="12" cy="12" r="9" /><path d="M9.5 17c1-2 1.5-4 2-6.5.3-1.5 2.5-1.5 2.7 0 .2 1.5-.7 3-2.2 3-1 0-1.6-.6-1.9-1.2M12 9a3 3 0 1 1 0 6" strokeLinecap="round" /></> },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-plum/8">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <span className="font-script text-3xl text-rose-dark">Muse</span>
          <p className="text-sm text-plum/55 mt-3 max-w-xs leading-relaxed">
            One cart for the small, women-run shops you already screenshot from Instagram.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-plum/15 flex items-center justify-center hover:bg-petal-light hover:border-transparent transition-colors"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#3D2C33" strokeWidth="1.6">{s.icon}</svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-3">Shop</p>
          <ul className="space-y-2 text-sm text-plum/60">
            <li><Link to="/" className="hover:text-plum">Discover</Link></li>
            <li><Link to="/shops" className="hover:text-plum">All shops</Link></li>
            <li><Link to="/?occasion=sale#discover" className="hover:text-plum">Sale</Link></li>
            <li><Link to="/cart" className="hover:text-plum">Cart</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Categories</p>
          <ul className="space-y-2 text-sm text-plum/60">
            {categories.map((c) => (
              <li key={c}>
                <Link to={`/?category=${encodeURIComponent(c)}#discover`} className="hover:text-plum">{c}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Sell</p>
          <ul className="space-y-2 text-sm text-plum/60">
            <li><Link to="/sell" className="hover:text-plum">Start selling</Link></li>
            <li><Link to="/dashboard" className="hover:text-plum">Seller dashboard</Link></li>
            <li><Link to="/login?as=seller" className="hover:text-plum">Seller log in</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pb-10 text-xs text-plum/40">
        © {new Date().getFullYear()} Muse. Made for the shops that build their whole world in a grid of nine photos.
      </div>
    </footer>
  );
}
