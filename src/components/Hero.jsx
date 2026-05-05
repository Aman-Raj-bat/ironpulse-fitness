import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <header className="hero">
      <div className="hero-overlay"></div>

      {/* Simple Navbar for brand identity */}
      <nav className="hero-nav container animate-fade-up">
        <div className="brand">
          <span className="brand-icon">⚡</span>
          <h1>IronPulse <span className="text-gradient">Fitness</span></h1>
        </div>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#transformations">Results</a>
          <a href="#pricing">Pricing</a>
          <a href="https://wa.me/1234567890?text=Hi%2C%20I%20saw%20your%20website%20and%20want%20to%20book%20a%20free%20trial" target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>Join Now</a>
        </div>
      </nav>

      <div className="hero-content container">
        <h1 className="hero-headline animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Transform Your Body in <span className="text-gradient">90 Days</span>
        </h1>
        <p className="hero-subtext animate-fade-up" style={{ animationDelay: '0.4s' }}>
          Stop making excuses. Achieve the powerful aesthetic and strength you've always wanted.
          Join the elite few who demand more from themselves. Limited spots available.
        </p>

        <div className="hero-cta animate-fade-up" style={{ animationDelay: '0.6s' }}>
          <a href="https://wa.me/1234567890?text=Hi%2C%20I%20saw%20your%20website%20and%20want%20to%20book%20a%20free%20trial" target="_blank" rel="noreferrer" className="btn-primary">Start Now</a>
        </div>

        {/* Offer Hook */}
        <div className="offer-hook animate-fade-up" style={{ animationDelay: '0.7s' }}>
          🎯 Free 1-Day Trial + Personalized Fitness Assessment
        </div>

        {/* Trust Bar */}
        <div className="trust-bar animate-fade-up" style={{ animationDelay: '0.8s' }}>
          <div className="trust-item">
            <span className="trust-icon">⭐</span>
            <span className="trust-text">4.8/5 Rating</span>
          </div>
          <div className="divider"></div>
          <div className="trust-item">
            <span className="trust-icon">👥</span>
            <span className="trust-text">500+ Members</span>
          </div>
          <div className="divider"></div>
          <div className="trust-item">
            <span className="trust-icon">🏆</span>
            <span className="trust-text">Certified Trainers</span>
          </div>
        </div>

        {/* Google Reviews Block */}
        <div className="google-reviews-block animate-fade-up" style={{ animationDelay: '0.9s' }}>
          <div className="google-stars">⭐⭐⭐⭐⭐</div>
          <p className="google-subtext">4.8/5 based on 127+ Google Reviews</p>
          <div className="google-testimonials">
            <div className="g-review">
              <span className="g-name">Arjun K.</span>
              <span className="g-text">"Best equipment in Kolkata."</span>
            </div>
            <div className="g-review">
              <span className="g-name">Sneha M.</span>
              <span className="g-text">"The PTs actually care."</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
