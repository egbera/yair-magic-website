import React from 'react';
import { Sparkles, Mail, Phone } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import './Footer.css';

const Footer = ({ onNavigateToShows, onNavigateToSection }) => {
  const handleLinkClick = (sectionId) => {
    if (onNavigateToSection) {
      onNavigateToSection(sectionId);
    }
  };

  return (
    <footer className="footer-section">
      <div className="container footer-content">
        
        <div className="footer-brand">
          <div className="logo footer-logo">
            <Sparkles className="logo-icon glow-text-gold" size={24} />
            <span className="logo-text">Yair<span className="glow-text-gold">Magic</span></span>
          </div>
          <p className="footer-tagline">
            Bringing wonder and amazement to your world.
          </p>
        </div>

        <div className="footer-links">
          <button 
            type="button" 
            className="footer-link footer-link-btn"
            onClick={() => handleLinkClick('home')}
          >
            Home
          </button>
          <button 
            type="button" 
            className="footer-link footer-link-btn"
            onClick={() => handleLinkClick('about')}
          >
            The Magician
          </button>
          <button 
            type="button" 
            className="footer-link footer-link-btn"
            onClick={() => handleLinkClick('video')}
          >
            Live Video
          </button>
          <button 
            type="button" 
            className="footer-link footer-link-btn footer-shows-highlight"
            onClick={onNavigateToShows}
          >
            Upcoming Shows
          </button>
          <button 
            type="button" 
            className="footer-link footer-link-btn"
            onClick={() => handleLinkClick('booking')}
          >
            Book Now
          </button>
        </div>

        <div className="footer-social">
          <a href="mailto:yairsirton8@gmail.com" className="social-icon" aria-label="Email Yair"><Mail size={20} /></a>
          <a href="https://www.instagram.com/magic_yair" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram @magic_yair"><InstagramIcon size={20} /></a>
          <a href="tel:0490850743" className="social-icon" aria-label="Call Yair"><Phone size={20} /></a>
        </div>

      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Yair Magic. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
