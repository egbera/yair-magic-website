import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import AboutSection from './components/AboutSection';
import FlindersVideoSection from './components/FlindersVideoSection';
import GallerySection from './components/GallerySection';
import TestimonialSection from './components/TestimonialSection';
import BookingSection from './components/BookingSection';
import UpcomingShowsPage from './components/UpcomingShowsPage';
import Footer from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash === '#upcoming-shows' ? 'upcoming-shows' : 'home';
    }
    return 'home';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#upcoming-shows') {
        setCurrentView('upcoming-shows');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setCurrentView('home');
        if (hash && hash !== '#home') {
          const targetId = hash.replace('#', '');
          const el = document.getElementById(targetId);
          if (el) {
            setTimeout(() => {
              el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToShows = () => {
    window.location.hash = '#upcoming-shows';
    setCurrentView('upcoming-shows');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    window.location.hash = '#home';
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId) => {
    if (sectionId === 'shows' || sectionId === 'upcoming-shows') {
      navigateToShows();
      return;
    }

    if (currentView !== 'home') {
      setCurrentView('home');
      window.location.hash = `#${sectionId}`;
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.location.hash = `#${sectionId}`;
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="App">
      <Navbar 
        currentView={currentView}
        onNavigateHome={navigateHome}
        onNavigateToShows={navigateToShows}
        onNavigateToSection={navigateToSection}
      />

      {currentView === 'home' ? (
        <main>
          <Hero3D onNavigateToShows={navigateToShows} />
          <AboutSection />
          <FlindersVideoSection onNavigateToShows={navigateToShows} />
          <GallerySection />
          <TestimonialSection />
          <BookingSection />
        </main>
      ) : (
        <main>
          <UpcomingShowsPage 
            onNavigateHome={navigateHome}
            onNavigateToBooking={() => navigateToSection('booking')}
          />
        </main>
      )}

      <Footer 
        onNavigateHome={navigateHome}
        onNavigateToShows={navigateToShows}
        onNavigateToSection={navigateToSection}
      />
    </div>
  );
}

export default App;
