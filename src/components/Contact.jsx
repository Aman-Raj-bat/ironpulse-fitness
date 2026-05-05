import React from 'react';
import { Send, MapPin, Mail, MessageCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container">

                {/* Final CTA Section */}
                <div className="final-cta">
                    <h2>Ready to <span className="text-gradient">Start Your Fitness Journey</span> Today?</h2>
                    <p>The best time to start was yesterday. The next best time is now.</p>
                </div>

                <div className="contact-wrapper">
                    <div className="contact-info">
                        <h3>Get In <span className="text-gradient">Touch</span></h3>
                        <p className="contact-desc">Have questions about our programs or pricing? Drop us a message or visit the club.</p>

                        <div className="contact-methods">
                            <div className="method">
                                <MapPin className="method-icon" />
                                <div>
                                    <h4>Location</h4>
                                    <p>Park Street, Kolkata, WB 700016</p>
                                </div>
                            </div>
                            <div className="method">
                                <Mail className="method-icon" />
                                <div>
                                    <h4>Email</h4>
                                    <p>join@ironpulsekolkata.in</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', alignItems: 'flex-start' }}>
                            <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Get instant response on WhatsApp</span>
                            <a href="https://wa.me/1234567890?text=Hi%2C%20I%20saw%20your%20website%20and%20want%20to%20book%20a%20free%20trial" target="_blank" rel="noreferrer" className="whatsapp-cta">
                                <MessageCircle size={24} />
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" placeholder="John Doe" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="john@example.com" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="goal">Fitness Goal</label>
                            <select id="goal">
                                <option value="weight_loss">Weight Loss</option>
                                <option value="muscle_gain">Muscle Gain</option>
                                <option value="strength">General Strength</option>
                            </select>
                        </div>
                        <button type="submit" className="btn-primary full-width form-btn">
                            <Send size={20} />
                            Submit Inquiry
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
