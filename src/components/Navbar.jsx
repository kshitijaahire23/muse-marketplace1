import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { categories } from '../data/mockData';
import AnnouncementBar from './AnnouncementBar';

const navLink = ({ isActive }) =>
  `text-sm font-medium transition-colors ${isActive ? 'text-plum' : 'text-plum/55 hover:text-plum'}`;

export default function Navbar() {
  const toggleCart = useCartStore((s) => s.toggleCart);
  const count = useCartStore((s) => s.count());
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');

  const submitSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search?q=${encodeURIComponent(search.trim())}`);
    setSearchOpen(false);
    setSearch('');
  };

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
    navigate('/');
  };

  const firstName = user?.name?.split(' ')[0];

  return (
    <header className="sticky top-0 z-40 bg-blush/90 backdrop-blur-md border-b border-plum/8">
      <AnnouncementBar />

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* mobile menu toggle */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden w-9 h-9 flex items-center justify-center -ml-2"
          aria-label="Open menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="1.8"><path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" /></svg>
        </button>

        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="font-script text-4xl leading-none text-rose-dark">Muse</span>
        </Link>

        {/* desktop nav with category mega-hover */}
        <nav className="hidden md:flex items-center gap-7">
          <div className="relative group">
            <button className="text-sm font-medium text-plum/55 group-hover:text-plum transition-colors flex items-center gap-1 py-8">
              Shop by category
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-0 hidden group-hover:block">
              <div className="bg-white rounded-card shadow-soft border border-plum/8 p-3 flex gap-1 min-w-[220px]">
                {categories.map((c) => (
                  <Link
                    key={c}
                    to={`/category/${c}`}
                    className="block px-3 py-2 rounded-lg text-sm text-plum/70 hover:bg-petal-light hover:text-plum transition-colors whitespace-nowrap"
                  >
                    {c}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <NavLink to="/sale" className="text-sm font-medium text-bloom hover:text-bloom-dark transition-colors">Sale</NavLink>
          <NavLink to="/shops" className={navLink}>Shops</NavLink>
          <NavLink to="/sell" className={navLink}>Sell on Muse</NavLink>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setSearchOpen((o) => !o)}
            aria-label="Search"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-petal-light transition-colors"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" /></svg>
          </button>

          {/* account dropdown — shows the logged-in name once you're signed in, like every other site */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setAccountOpen((o) => !o)}
              aria-label="Account"
              className={`h-10 rounded-full flex items-center gap-2 transition-colors ${user ? 'pl-1 pr-3 bg-petal-light hover:bg-petal' : 'w-10 justify-center hover:bg-petal-light'}`}
            >
              {user ? (
                <>
                  <span className="w-8 h-8 rounded-full bg-rose-gradient text-white text-xs font-tag flex items-center justify-center shrink-0">
                    {firstName?.[0]?.toUpperCase()}
                  </span>
                  <span className="text-sm font-medium text-plum max-w-[100px] truncate">{firstName}</span>
                </>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="1.8"><circle cx="12" cy="8" r="3.5" /><path d="M4.5 20c1.6-3.6 4.6-5.5 7.5-5.5s5.9 1.9 7.5 5.5" strokeLinecap="round" /></svg>
              )}
            </button>
            {accountOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setAccountOpen(false)} />
                <div className="absolute right-0 top-full mt-2 z-40 bg-white rounded-card shadow-soft border border-plum/8 p-4 w-64">
                  {user ? (
                    <>
                      <p className="text-sm font-medium mb-0.5">{user.name}</p>
                      <p className="text-xs text-plum/45 mb-4 truncate">{user.email}</p>
                      <div className="flex flex-col gap-1.5">
                        {user.role === 'seller' ? (
                          <Link to="/dashboard" onClick={() => setAccountOpen(false)} className="text-sm text-plum/70 hover:text-plum py-1.5">Seller dashboard</Link>
                        ) : (
                          <Link to="/cart" onClick={() => setAccountOpen(false)} className="text-sm text-plum/70 hover:text-plum py-1.5">My cart</Link>
                        )}
                        <button onClick={handleLogout} className="text-sm text-rose hover:text-rose-dark py-1.5 text-left">Log out</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="eyebrow mb-2">Shopping</p>
                      <div className="flex gap-2 mb-4">
                        <Link to="/login" onClick={() => setAccountOpen(false)} className="btn-secondary flex-1 !py-2 text-xs">Log in</Link>
                        <Link to="/signup" onClick={() => setAccountOpen(false)} className="btn-primary flex-1 !py-2 text-xs">Sign up</Link>
                      </div>
                      <p className="eyebrow mb-2">Selling</p>
                      <div className="flex gap-2">
                        <Link to="/login?as=seller" onClick={() => setAccountOpen(false)} className="btn-secondary flex-1 !py-2 text-xs">Log in</Link>
                        <Link to="/sell" onClick={() => setAccountOpen(false)} className="btn-primary flex-1 !py-2 text-xs">Set up shop</Link>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>

          <button
            onClick={toggleCart}
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
            className="relative w-11 h-11 rounded-full bg-petal-light flex items-center justify-center hover:bg-petal transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="1.6">
              <path d="M6 8h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-bloom text-white text-[11px] font-tag flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-plum/8 bg-white">
          <form onSubmit={submitSearch} className="max-w-3xl mx-auto px-6 py-3 relative">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#341F29" strokeWidth="2" className="absolute left-9 top-1/2 -translate-y-1/2 opacity-40">
              <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search a look, a piece, or a shop…"
              className="w-full rounded-pin border border-plum/15 bg-blush pl-10 pr-4 py-2.5 text-sm focus:border-rose outline-none"
            />
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className="md:hidden border-t border-plum/8 bg-white px-6 py-5 space-y-4">
          <div>
            <p className="eyebrow mb-2">Shop by category</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <Link
                  key={c}
                  to={`/category/${c}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-1.5 rounded-pin bg-petal-light text-plum/70 text-sm"
                >
                  {c}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-2 border-t border-plum/8">
            <Link to="/sale" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-bloom">Sale</Link>
            <Link to="/shops" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-plum/70">Shops</Link>
            <Link to="/sell" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-plum/70">Sell on Muse</Link>
            {user ? (
              <>
                <span className="text-sm text-plum/50">Signed in as {user.name}</span>
                {user.role === 'seller' && (
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-plum/70">Seller dashboard</Link>
                )}
                <button onClick={() => { logout(); setMobileOpen(false); navigate('/'); }} className="text-sm font-medium text-rose text-left">Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-plum/70">Log in to shop</Link>
                <Link to="/signup" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-plum/70">Sign up to shop</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
