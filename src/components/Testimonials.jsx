import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            name: "Priya Sharma",
            role: "Member for 1 year",
            text: "The energy at IronPulse is unmatched. You walk in, and you just want to push harder. The trainers genuinely care about your progress."
        },
        {
            id: 2,
            name: "Rahul Desai",
            role: "Member for 6 months",
            text: "I've been to a dozen gyms in Kolkata. None have the equipment quality or the community feel that IronPulse provides. Worth every rupee."
        },
        {
            id: 3,
            name: "Anjali Banerjee",
            role: "Member for 2 years",
            text: "Lost 15 kgs and found my confidence. The group classes are intense but scalable for beginners. Highly recommend!"
        }
    ];

    return (
        <section id="testimonials" className="section testimonials-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">The <span className="text-gradient">IronPulse</span> Army</h2>
                    <p className="section-subtitle">Don't just take our word for it. Hear from our members.</p>
                </div>

                <div className="testimonials-grid">
                    {reviews.map((review) => (
                        <div key={review.id} className="testimonial-card">
                            <div className="quote-icon">"</div>
                            <p className="review-text">{review.text}</p>
                            <div className="reviewer">
                                <div className="reviewer-info">
                                    <h4>{review.name}</h4>
                                    <span>{review.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
