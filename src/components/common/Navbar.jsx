import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/logo.png';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="RELIDRIVE home">
          <img src={logo} alt="" />
          <span className="brand-name">RELIDRIVE</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-toggle-lines" aria-hidden="true" />
        </button>

        <div
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a href="#service-area" onClick={closeMenu}>Where we operate</a>
          <a href="#why-relidrive" onClick={closeMenu}>Why RELIDRIVE</a>
          <a className="nav-cta" href="tel:9188799848" onClick={closeMenu}>Call 9188799848</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;