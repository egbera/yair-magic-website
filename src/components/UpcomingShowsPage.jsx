import React from 'react';
import { 
  Sparkles, 
  ArrowLeft, 
  Calendar,
  MapPin,
  Ticket,
  Mail,
  Phone,
  ExternalLink,
  Star
} from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import './UpcomingShowsPage.css';

const UpcomingShowsPage = ({ onNavigateHome, onNavigateToBooking }) => {
  return (
    <div className="upcoming-shows-page">
      {/* Page Header */}
      <section className="shows-hero-section">
        <div className="container">
          <button 
            className="btn-back-home" 
            onClick={onNavigateHome}
            type="button"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </button>

          <div className="shows-header-content">
            <div className="section-header">
              <Sparkles className="glow-text-gold" size={24} />
              <h3 className="section-subtitle">Live Tour & Appearances</h3>
            </div>
            <h1 className="shows-main-title">
              Upcoming <span className="glow-text-gold">Shows</span>
            </h1>
            <p className="shows-main-description">
              Catch Yair (Mystro) live on stage. From the Melbourne Fringe Festival to private events, witness the magic in person.
            </p>
          </div>
        </div>
      </section>

      {/* Show Posters Section */}
      <section className="shows-posters-section container">
        <div className="posters-grid">
          
          {/* Best of Fringe Magic */}
          <div className="poster-showcase glass-panel">
            <div className="poster-frame poster-frame-light">
              <div className="poster-glow poster-glow-purple" aria-hidden="true"></div>
              <img 
                src="/BestofFringe.jpeg" 
                alt="Best of Fringe Magic — Melbourne Fringe Festival, Saturday 10th October. Come watch Yair and other magicians perform." 
                className="poster-image"
              />
            </div>
            <div className="poster-details">
              <div className="poster-badge">
                <Calendar size={14} />
                <span>Melbourne Fringe Festival</span>
              </div>
              <h3 className="poster-title">Best of Fringe <span className="glow-text-gold">Magic</span></h3>
              <p className="poster-description">
                A curated showcase featuring a rotating cast of illusionists and magicians performing experimental, alternative magic acts during the Melbourne Fringe Festival.
              </p>
              <div className="poster-meta">
                <div className="meta-item">
                  <Calendar size={16} className="glow-text-gold" />
                  <span>Saturday, 10th October</span>
                </div>
                <div className="meta-item">
                  <MapPin size={16} className="glow-text-gold" />
                  <span>Melbourne Fringe, VIC</span>
                </div>
              </div>
              <a 
                href="https://melbournefringe.com.au" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-poster-action"
              >
                <Ticket size={18} />
                <span>Get Tickets at melbournefringe.com.au</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Mystro Service Poster */}
          <div className="poster-showcase glass-panel">
            <div className="poster-frame poster-frame-dark">
              <div className="poster-glow poster-glow-gold" aria-hidden="true"></div>
              <img 
                src="/MystroService.jpeg" 
                alt="Mystro Live Magic Show — Close-up magic, big impact, unforgettable. 8 years of magic. Perfect for parties, events, and special occasions. 100 AUD." 
                className="poster-image"
              />
            </div>
            <div className="poster-details">
              <div className="poster-badge poster-badge-gold">
                <Star size={14} />
                <span>Book Mystro</span>
              </div>
              <h3 className="poster-title">Mystro <span className="glow-text-gold">Live Magic Show</span></h3>
              <p className="poster-description">
                Close-up magic. Big impact. Unforgettable. With 8 years of experience, Mystro delivers amazing magic shows perfect for parties, events, and special occasions.
              </p>
              <div className="poster-meta">
                <div className="meta-item">
                  <Sparkles size={16} className="glow-text-gold" />
                  <span>Magic Show — $100 AUD</span>
                </div>
                <div className="meta-item">
                  <MapPin size={16} className="glow-text-gold" />
                  <span>Melbourne & Surrounds</span>
                </div>
              </div>
              <button 
                type="button"
                className="btn-poster-action btn-poster-book"
                onClick={onNavigateToBooking}
              >
                <Ticket size={18} />
                <span>Book Mystro For Your Event</span>
              </button>
            </div>
          </div>

        </div>

        {/* Contact & Follow Section */}
        <div className="shows-contact-banner glass-panel">
          <div className="banner-content">
            <div className="banner-header">
              <Star className="glow-text-gold" size={24} />
              <h3>Get In Touch With Yair</h3>
            </div>
            <p>
              Follow Yair on Instagram for behind-the-scenes magic, or reach out to book him for your next event.
            </p>
          </div>
          <div className="banner-actions">
            <a 
              href="https://www.instagram.com/magic_yair" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-social-cta btn-instagram"
            >
              <InstagramIcon size={20} />
              <span>@magic_yair</span>
            </a>
            <a 
              href="mailto:yairsirton8@gmail.com" 
              className="btn-social-cta btn-email"
            >
              <Mail size={20} />
              <span>yairsirton8@gmail.com</span>
            </a>
            <a 
              href="tel:0490850743" 
              className="btn-social-cta btn-phone"
            >
              <Phone size={20} />
              <span>0490 850 743</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UpcomingShowsPage;
