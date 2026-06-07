import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FaBook } from '../lib/icons';
import '../styles/Navbar.css';

const NAV_ITEMS = [
  { to: '/',          label: 'Home'      },
  { to: '/about',     label: 'About'     },
  { to: '/programs',  label: 'Programs'  },
  { to: '/donate',    label: 'Donate'    },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/contact',   label: 'Contact'   },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location                = useLocation();
  const isHome                  = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const navClass = [
    'navbar',
    scrolled            ? 'scrolled'         : '',
    !isHome             ? 'solid'            : '',
    isHome && !scrolled ? 'hero-transparent' : '',
  ].filter(Boolean).join(' ');

  return (
    <header className={navClass}>
      <div className="nav-container">

        {/* ── Logo ── */}
        <Link to="/" className="nav-logo" aria-label="Black Literacy Code — Home">
          <div className="logo-badge" aria-hidden="true">
            <FaBook />
          </div>
          <div className="logo-text">
            <span className="logo-main">Black Literacy</span>
            <span className="logo-sub">Code</span>
          </div>
        </Link>

        {/* ── Mobile hamburger ── */}
        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>

        {/* ── Nav Links ── */}
        <nav className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* ── Donate CTA ── */}
        <Link to="/donate" className="btn btn-primary nav-cta">
          Donate Now
        </Link>

      </div>
    </header>
  );
}
