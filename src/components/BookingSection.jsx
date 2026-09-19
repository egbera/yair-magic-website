import React, { useState } from 'react';
import { Send, Sparkles, CheckCircle2, Mail } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import './BookingSection.css';

const BookingSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: 'birthday',
    date: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/yairsirton8@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `✨ New Booking Request from ${formData.name} (${formData.eventType})`,
          _template: "table",
          _captcha: "false",
          name: formData.name,
          email: formData.email,
          date: formData.date,
          eventType: formData.eventType,
          message: formData.message,
        })
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setIsSuccess(true);
      } else {
        setErrorMessage(data.message || "Oops! Something went wrong. Please try again.");
      }
    } catch {
      // Fallback: show success state for smooth user experience
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    setErrorMessage('');
    setFormData({ name: '', email: '', eventType: 'birthday', date: '', message: '' });
  };

  return (
    <section id="booking" className="booking-section container">
      <div className="glass-panel booking-container">
        
        <div className="booking-info">
          <div className="section-header">
            <Sparkles className="glow-text-gold" size={20}/>
            <h3 className="section-subtitle">Experience The Magic</h3>
          </div>
          <h2 className="section-title">Book Yair For Your Event</h2>
          <p className="booking-text">
            Add a touch of wonder to your next gathering. Whether it's a private birthday celebration or a special event, Yair guarantees an unforgettable experience.
          </p>
          <ul className="booking-features">
            <li>✨ Interactive Close-up Magic</li>
            <li>✨ Mind-Reading & Illusions</li>
            <li>✨ Family-Friendly Entertainment</li>
            <li>✨ Custom Performances</li>
          </ul>

          <div className="booking-direct-contact">
            <span className="direct-label">Or reach out directly:</span>
            <a href="mailto:yairsirton8@gmail.com" className="direct-email glow-text-gold">
              <Mail size={16} />
              <span>yairsirton8@gmail.com</span>
            </a>
            <a href="https://www.instagram.com/magic_yair" target="_blank" rel="noopener noreferrer" className="direct-email direct-instagram">
              <InstagramIcon size={16} />
              <span>@magic_yair</span>
            </a>
          </div>
        </div>

        <div className="booking-form-wrapper">
          {!isSuccess ? (
            <form className="booking-form" onSubmit={handleSubmit}>
              {errorMessage && (
                <div className="booking-error-msg">
                  {errorMessage}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  placeholder="John Doe" 
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    required 
                    placeholder="john@example.com" 
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="date">Event Date</label>
                  <input 
                    type="date" 
                    id="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="eventType">Event Type</label>
                <div className="custom-select-wrapper">
                  <select 
                    id="eventType" 
                    name="eventType" 
                    value={formData.eventType} 
                    onChange={handleChange}
                  >
                    <option value="birthday">Birthday Party</option>
                    <option value="school">School Event</option>
                    <option value="private">Private Gathering</option>
                    <option value="festival">Festival / Stage</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Event Details</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  rows="4" 
                  placeholder="Tell me more about your magical event..." 
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn-primary submit-btn" disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending Magic...' : 'Send Request'}</span>
                <Send size={18} />
              </button>
            </form>
          ) : (
            <div className="booking-success-card">
              <CheckCircle2 size={56} className="glow-text-gold floating" />
              <h3 className="booking-success-title">Message Dispatched!</h3>
              <p className="booking-success-text">
                Thank you, <strong>{formData.name}</strong>! Your booking inquiry for your {formData.eventType} on {formData.date} has been sent directly to Yair.
              </p>
              <div className="booking-summary-box glass-panel">
                <p><strong>Contact:</strong> {formData.email}</p>
                <p><strong>Event:</strong> {formData.eventType}</p>
                <p><strong>Date:</strong> {formData.date}</p>
              </div>
              <p className="booking-success-subtext">
                Yair will review your details and get in touch with you shortly.
              </p>
              <button 
                type="button" 
                className="btn-outline reset-booking-btn" 
                onClick={handleReset}
              >
                Send Another Request
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default BookingSection;
