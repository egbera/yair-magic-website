import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ currentView = 'home', onNavigateToShows, onNavigateToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId) => {
    setIsMobileMenuOpen(false);
    if (onNavigateToSection) {
      onNavigateToSection(sectionId);
    }
  };

  const handleShowsClick = () => {
    setIsMobileMenuOpen(false);
    if (onNavigateToShows) {
      onNavigateToShows();
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container nav-content">
        <a 
          href="#home" 
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
        >
          <Sparkles className="logo-icon" size={24} />
          <span className="logo-text">Yair<span className="glow-text-gold">Magic</span></span>
        </a>

        <div className="desktop-links">
          <a 
            href="#home" 
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
          >
            Home
          </a>
          <a 
            href="#about" 
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
          >
            The Magician
          </a>
          <a 
            href="#video" 
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('video');
            }}
          >
            Live Video
          </a>
          <button 
            type="button"
            className={`nav-link nav-link-btn nav-link-shows ${currentView === 'upcoming-shows' ? 'active' : ''}`}
            onClick={handleShowsClick}
          >
            <span className="nav-shows-dot"></span>
            <span>Upcoming Shows</span>
          </button>
          <a 
            href="#booking" 
            className="btn-primary nav-btn"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('booking');
            }}
          >
            Book Now
          </a>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu glass-panel">
          <a 
            href="#home" 
            className={`mobile-link ${currentView === 'home' ? 'active' : ''}`} 
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
          >
            Home
          </a>
          <a 
            href="#about" 
            className="mobile-link" 
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
          >
            The Magician
          </a>
          <a 
            href="#video" 
            className="mobile-link" 
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('video');
            }}
          >
            Live Video
          </a>
          <button 
            type="button"
            className={`mobile-link mobile-link-btn nav-link-shows ${currentView === 'upcoming-shows' ? 'active' : ''}`} 
            onClick={handleShowsClick}
          >
            <span className="nav-shows-dot"></span>
            <span>Upcoming Shows</span>
          </button>
          <a 
            href="#booking" 
            className="btn-primary mobile-btn" 
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('booking');
            }}
          >
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
