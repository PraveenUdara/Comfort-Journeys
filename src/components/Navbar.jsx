import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ onNavigate, currentPage }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'Packages', page: 'packages' },
    { label: 'Destinations', page: 'destinations' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNav = (page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Backdrop for mobile menu */}
      <div
        className={`nav-backdrop ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <div className="logo" onClick={() => handleNav('home')}>
            <span className="logo-icon">✈</span>
            <div>
              <span className="logo-main">Comfort Journeys</span>
              <span className="logo-sub">LK</span>
            </div>
          </div>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navLinks.map(link => (
              <li key={link.page}>
                <button
                  className={`nav-link ${currentPage === link.page ? 'active' : ''}`}
                  onClick={() => handleNav(link.page)}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button className="btn btn-primary nav-cta" onClick={() => handleNav('contact')}>
                Book Now
              </button>
            </li>
          </ul>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
