import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, MessageCircle } from 'lucide-react';
import QaratLogo from './QaratLogo';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  const headerClass = `header-container ${scrolled || !isHomePage ? 'scrolled' : ''}`;

  return (
    <>
      <header className={headerClass}>
        <div className="header-content">
          <Link to="/" className="header-logo" onClick={closeMobileMenu} aria-label="Qarat Interior Decorator Home">
            <QaratLogo size="default" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" className="nav-link">Home</Link>
            
            <div className="dropdown-container">
              <Link to="/interior-work" className="dropdown-toggle" style={{ textDecoration: 'none', color: 'inherit' }}>
                Interior Work <ChevronDown size={14} />
              </Link>
              <div className="dropdown-menu">
                <Link to="/interior-work/ceiling-work" className="dropdown-item">Ceiling &amp; Partition Work</Link>
                <Link to="/interior-work/wall-decorative-work" className="dropdown-item">Wall &amp; Decorative Work</Link>
                <Link to="/interior-work/modular-kitchen-furniture" className="dropdown-item">Modular Kitchen &amp; Furniture</Link>
                <Link to="/interior-work/commercial-turnkey-interiors" className="dropdown-item">Commercial &amp; Turnkey</Link>
              </div>
            </div>

            <div className="dropdown-container">
              <Link to="/material-supply" className="dropdown-toggle" style={{ textDecoration: 'none', color: 'inherit' }}>
                Material Supply <ChevronDown size={14} />
              </Link>
              <div className="dropdown-menu">
                <Link to="/material-supply/gypsum-boards-ceiling-materials" className="dropdown-item">Gypsum Boards &amp; Plaster</Link>
                <Link to="/material-supply/framing-hardware" className="dropdown-item">Ceiling Framing &amp; Hardware</Link>
                <Link to="/material-supply/panels" className="dropdown-item">Panels (PVC &amp; WPC)</Link>
                <Link to="/material-supply/decorative-materials" className="dropdown-item">Decorative Surfaces &amp; Sheets</Link>
              </div>
            </div>

            <Link to="/projects" className="nav-link">Projects</Link>
            <Link to="/about" className="nav-link">About</Link>
            
            <Link to="/get-quote" className="header-quote-btn">Get Quote</Link>
          </nav>

          {/* Mobile Toggle */}
          <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Open navigation menu" aria-expanded={mobileOpen}>
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Panel */}
      <div className={`mobile-nav-overlay ${mobileOpen ? 'open' : ''}`} onClick={closeMobileMenu}></div>
      <div className={`mobile-nav-panel ${mobileOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <Link to="/" onClick={closeMobileMenu} style={{ textDecoration: 'none', color: '#24211E' }}>
            <QaratLogo size="sm" />
          </Link>
          <button className="mobile-close-btn" onClick={closeMobileMenu} aria-label="Close navigation menu" style={{ float: 'none', margin: 0, padding: '4px' }}>
            <X size={24} />
          </button>
        </div>
        
        <div className="mobile-nav-links">
          <Link to="/" className="mobile-nav-link" onClick={closeMobileMenu}>Home</Link>
          
          <div>
            <Link to="/interior-work" className="mobile-nav-link" style={{border: 'none', paddingBottom: 0}} onClick={closeMobileMenu}>Interior Work</Link>
            <div className="mobile-nav-group-title">Services</div>
            <Link to="/interior-work/ceiling-work" className="mobile-sub-link" onClick={closeMobileMenu}>Ceiling &amp; Partition Work</Link>
            <Link to="/interior-work/wall-decorative-work" className="mobile-sub-link" onClick={closeMobileMenu}>Wall &amp; Decorative Work</Link>
            <Link to="/interior-work/modular-kitchen-furniture" className="mobile-sub-link" onClick={closeMobileMenu}>Modular Kitchen &amp; Furniture</Link>
            <Link to="/interior-work/commercial-turnkey-interiors" className="mobile-sub-link" onClick={closeMobileMenu}>Commercial &amp; Turnkey</Link>
          </div>

          <div>
            <Link to="/material-supply" className="mobile-nav-link" style={{border: 'none', paddingBottom: 0}} onClick={closeMobileMenu}>Material Supply</Link>
            <div className="mobile-nav-group-title">Products</div>
            <Link to="/material-supply/gypsum-boards-ceiling-materials" className="mobile-sub-link" onClick={closeMobileMenu}>Gypsum Boards &amp; Plaster</Link>
            <Link to="/material-supply/framing-hardware" className="mobile-sub-link" onClick={closeMobileMenu}>Ceiling Framing &amp; Hardware</Link>
            <Link to="/material-supply/panels" className="mobile-sub-link" onClick={closeMobileMenu}>Panels (PVC &amp; WPC)</Link>
            <Link to="/material-supply/decorative-materials" className="mobile-sub-link" onClick={closeMobileMenu}>Decorative Surfaces &amp; Sheets</Link>
          </div>

          <Link to="/projects" className="mobile-nav-link" onClick={closeMobileMenu}>Projects</Link>
          <Link to="/about" className="mobile-nav-link" onClick={closeMobileMenu}>About</Link>
        </div>

        <div className="mobile-contact-area">
          <Link to="/get-quote" className="mobile-quote-btn" onClick={closeMobileMenu}>Get Quote</Link>
          <a href="tel:09336411421" className="mobile-action-btn"><Phone size={18} /> Call Us</a>
          <a href="https://wa.me/919336411421" className="mobile-action-btn"><MessageCircle size={18} /> WhatsApp</a>
        </div>
      </div>
    </>
  );
};

export default Header;
