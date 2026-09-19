import React, { useRef, useState } from 'react';
import { Play, Sparkles, MapPin, Film } from 'lucide-react';
import './FlindersVideoSection.css';

const FlindersVideoSection = ({ onNavigateToShows }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="video" className="flinders-video-section container">
      <div className="section-header center-header">
        <Sparkles className="glow-text-gold" size={24} />
        <h3 className="section-subtitle">Live In Action</h3>
      </div>
      <h2 className="section-title text-center">
        Flinders Street <span className="glow-text-gold">Magic</span>
      </h2>
      <p className="video-section-desc text-center">
        Witness raw, uncut street magic recorded live in Melbourne. Real reactions, genuine astonishment, and mind-bending sleight of hand.
      </p>

      <div className="video-theater-wrapper">
        <div className="ambient-light-glow" aria-hidden="true"></div>

        <div className="video-frame glass-panel">
          <div className="video-status-bar">
            <div className="status-pill">
              <span className="live-dot"></span>
              <span>LIVE STREET PERFORMANCE</span>
            </div>
            <div className="location-pill">
              <MapPin size={14} className="gold-icon" />
              <span>Flinders, Melbourne</span>
            </div>
          </div>

          <div className="video-container">
            <video
              ref={videoRef}
              src="/YairFlinders.mp4"
              className="magic-video"
              playsInline
              preload="metadata"
              controls
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            {!isPlaying && (
              <div className="play-overlay" onClick={togglePlay}>
                <div className="play-button-pulse">
                  <Play size={36} fill="#ffbe3d" color="#ffbe3d" className="play-icon" />
                </div>
                <span className="play-text">Watch Yair Live</span>
              </div>
            )}
          </div>

          <div className="video-footer-meta">
            <div className="video-tags">
              <span className="tag">#StreetMagic</span>
              <span className="tag">#Melbourne</span>
              <span className="tag">#SleightOfHand</span>
              <span className="tag">#Flinders</span>
            </div>
            {onNavigateToShows && (
              <button 
                type="button"
                className="btn-video-cta"
                onClick={onNavigateToShows}
              >
                <span>See Upcoming Live Shows</span>
                <Sparkles size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlindersVideoSection;
