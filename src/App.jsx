import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Transformations from './components/Transformations';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import StickyCTA from './components/StickyCTA';

function App() {
  return (
    <div className="app">
      <div className="top-urgency-banner" style={{ background: 'var(--accent-red)', color: 'white', textAlign: 'center', padding: '0.6rem', fontWeight: 'bold', fontSize: '0.9rem', letterSpacing: '0.5px' }}>
        🔥 LIMITED SLOTS: Only 5 memberships available for this month's intake! 🔥
      </div>
      <Hero />
      <Services />
      <Transformations />
      <Pricing />
      <Testimonials />
      <Contact />
      <StickyCTA />

      <footer style={{ padding: '2rem 0', textAlign: 'center', backgroundColor: '#000', borderTop: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>
        <p>&copy; {new Date().getFullYear()} IronPulse Fitness, Kolkata. Built for strength.</p>
      </footer>
    </div>
  );
}

export default App;
