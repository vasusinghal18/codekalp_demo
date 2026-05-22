import React from 'react';
import './ContactUs.css';

export default function ContactUs({ onBack }) {
  return (
    <div className="contact-page">
      <div className="contact-nav">
        <button onClick={onBack} className="btn-back">← Back to Home</button>
      </div>

      <div className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <h1 className="contact-hero-title">Get In Touch</h1>
        <p className="contact-hero-subtitle">The Ultimate Guide to be valuable in Gen AI.</p>
      </div>

      <div className="contact-form-wrapper">
        <div className="contact-card">
          <h2 className="contact-card-title">Send us a message ✉</h2>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Name<span className="req">*</span></label>
              <input type="text" placeholder="Enter your name" required />
            </div>

            <div className="form-group">
              <label>Email<span className="req">*</span></label>
              <input type="email" placeholder="Enter your email" required />
            </div>

            <div className="form-group">
              <label>Phone Number<span className="req">*</span></label>
              <input type="tel" placeholder="Enter your Phone Number" required />
            </div>

            <div className="form-group">
              <label>Subject<span className="req">*</span></label>
              <input type="text" placeholder="Enter your Subject" required />
            </div>

            <div className="form-group">
              <label>Message<span className="req">*</span></label>
              <textarea placeholder="Enter your message" rows="4" required></textarea>
            </div>

            {/* Fake ReCaptcha */}
            <div className="recaptcha-mock">
              <div className="rc-left">
                <input type="checkbox" className="rc-checkbox" />
                <span className="rc-text">I'm not a robot</span>
              </div>
              <div className="rc-right">
                <div className="rc-logo">♻️</div>
                <div className="rc-brand">reCAPTCHA</div>
              </div>
            </div>

            <button type="submit" className="btn-submit">
              Submit
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
