import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Flame, Heart, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGES } from '../data/translations';

export default function Header() {
  const {
    theme,
    toggleTheme,
    lang,
    setLang,
    t,
    favorites,
    cartCount,
    setIsCartOpen,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/menu', label: t.nav.menu },
    { to: '/favorites', label: t.nav.favorites, badge: favorites.length },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <span className="brand-icon">
            <Flame size={20} strokeWidth={2.4} />
          </span>
          <span className="brand-name">{t.brand}</span>
        </Link>

        <nav className={`main-nav ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span className="nav-badge">{item.badge}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switcher" role="group" aria-label="Language selector">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`lang-btn ${lang === item.code ? 'active' : ''}`}
                onClick={() => setLang(item.code)}
                title={item.name}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.header.lightMode : t.header.darkMode}
            title={theme === 'dark' ? t.header.lightMode : t.header.darkMode}
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <Link
            to="/favorites"
            className="icon-btn favorites-quick-btn"
            aria-label={t.header.favoritesTooltip}
            title={t.header.favoritesTooltip}
          >
            <Heart size={19} />
            {favorites.length > 0 && <span className="icon-badge">{favorites.length}</span>}
          </Link>

          <button
            type="button"
            className="cart-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label={t.header.cart}
          >
            <ShoppingBag size={18} />
            <span className="cart-label">{t.header.cart}</span>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
