import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Close, DarkModeOutlined, FavoriteBorder, LightModeOutlined, Menu,
  PersonOutline, Search, ShoppingBagOutlined,
} from '@mui/icons-material';
import useStore from '../../hooks/useStore';
import AuthDialog from '../auth/AuthDialog';
import Toast from '../ui/Toast';

const navItems = [
  { label: 'New arrivals', to: '/shop?sort=newest' },
  { label: 'Living', to: '/shop?category=Living' },
  { label: 'Workspace', to: '/shop?category=Workspace' },
  { label: 'Audio', to: '/shop?category=Audio' },
];

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, wishlist, theme, toggleTheme, user, logout, toast, dismissToast } = useStore();

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.search]);

  const submitSearch = (event) => {
    event.preventDefault();
    const value = search.trim();
    navigate(value ? `/shop?search=${encodeURIComponent(value)}` : '/shop');
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>Complimentary delivery on orders over ₹5,000</span>
        <span className="announcement-extra">30-day returns · Thoughtfully curated</span>
      </div>
      <header className="header">
        <div className="header-inner">
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu />
          </button>
          <Link className="brand" to="/" aria-label="NOVA home">
            NO<span>V</span>A
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink key={item.label} to={item.to}>{item.label}</NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-button" onClick={() => setSearchOpen((value) => !value)} aria-label="Search">
              <Search />
            </button>
            <button className="icon-button theme-button" onClick={toggleTheme} aria-label={`Use ${theme === 'light' ? 'dark' : 'light'} mode`}>
              {theme === 'light' ? <DarkModeOutlined /> : <LightModeOutlined />}
            </button>
            <button className="icon-button account-button" onClick={user ? logout : () => setAuthOpen(true)} aria-label={user ? 'Sign out' : 'Sign in'}>
              <PersonOutline />
              <span>{user ? user.firstname : 'Sign in'}</span>
            </button>
            <Link className="icon-button count-button" to="/wishlist" aria-label={`${wishlist.length} saved items`}>
              <FavoriteBorder />
              {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
            </Link>
            <Link className="icon-button count-button" to="/cart" aria-label={`${cartCount} items in bag`}>
              <ShoppingBagOutlined />
              {cartCount > 0 && <span className="count">{cartCount}</span>}
            </Link>
          </div>
        </div>
        {searchOpen && (
          <form className="header-search" onSubmit={submitSearch}>
            <Search />
            <input
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search objects, spaces, and ideas"
              aria-label="Search products"
            />
            <button type="submit">Search</button>
          </form>
        )}
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <Link className="brand footer-brand" to="/">NOVA</Link>
            <p>Useful, beautiful objects for a more considered everyday.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link to="/shop">All products</Link>
            <Link to="/wishlist">Saved items</Link>
            <Link to="/cart">Your bag</Link>
          </div>
          <div>
            <h3>Care</h3>
            <span>Delivery & returns</span>
            <span>Product care</span>
            <span>Contact studio</span>
          </div>
          <div>
            <h3>Stay curious</h3>
            <p>Monthly notes on thoughtful design—nothing noisy.</p>
            <form className="newsletter" onSubmit={(event) => event.preventDefault()}>
              <input type="email" placeholder="Email address" aria-label="Email address" />
              <button aria-label="Subscribe">→</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NOVA Studio</span>
          <span>Designed for slower, better shopping.</span>
        </div>
      </footer>

      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <button className="drawer-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
        <div className="drawer-panel">
          <div className="drawer-head">
            <span className="brand">NOVA</span>
            <button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><Close /></button>
          </div>
          {navItems.map((item) => <NavLink key={item.label} to={item.to}>{item.label}<span>↗</span></NavLink>)}
          <NavLink to="/shop">Shop everything<span>↗</span></NavLink>
          <button className="drawer-account" onClick={() => { setMenuOpen(false); setAuthOpen(true); }}>
            <PersonOutline /> {user ? `Hello, ${user.firstname}` : 'Sign in or create account'}
          </button>
        </div>
      </div>

      {authOpen && <AuthDialog onClose={() => setAuthOpen(false)} />}
      {toast && <Toast {...toast} onClose={dismissToast} />}
    </div>
  );
}
