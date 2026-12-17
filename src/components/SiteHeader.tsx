import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { author } from '../data/author';
import { ArrowRightIcon, CloseIcon, MenuIcon } from './Icons';

const navigation = [
  { to: '/books', label: 'Books', meta: 'Four titles' },
  { to: '/about', label: 'The author', meta: 'A biography' },
  { to: '/#collections', label: 'Collections', meta: 'Three shelves' },
  { to: '/about#contact', label: 'Contact', meta: 'A letter' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const isActive = (to: string) => {
    if (to === '/books') return location.pathname.startsWith('/books') || location.pathname.startsWith('/read');
    if (to === '/about') return location.pathname.startsWith('/about');
    return false;
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" className="wordmark" aria-label={`${author.name} — home`}>
            <span className="wordmark__text">{author.name}</span>
            <span className="wordmark__sub">{author.role}</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`site-nav__link${isActive(item.to) ? ' is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <Link className="header-cta" to="/read/the-quiet-hours">
              Begin reading
              <ArrowRightIcon size={13} />
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="menu__top">
            <span className="wordmark__text">{author.name}</span>
            <button
              type="button"
              className="menu__close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              autoFocus
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <nav className="menu__nav" aria-label="Menu">
            <Link to="/" className="menu__link">
              <span className="menu__num">·</span>
              <span className="menu__label">Home</span>
              <span className="menu__meta">Front page</span>
            </Link>
            {navigation.map((item, index) => (
              <Link key={item.to} to={item.to} className="menu__link">
                <span className="menu__num">{String(index + 1).padStart(2, '0')}</span>
                <span className="menu__label">{item.label}</span>
                <span className="menu__meta">{item.meta}</span>
              </Link>
            ))}
          </nav>

          <div className="menu__foot">
            <a className="btn btn--solid" href={`mailto:${author.email}`}>
              Write to the author
            </a>
            <p>Sample edition · the books, covers and PDFs are placeholders for review.</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
