import React from 'react';
import './Transformations.css';

const Transformations = () => {
    const results = [
        {
            id: 1,
            stats: "-12kg in 3 months",
            timeframe: "12 Weeks",
            name: "Rohan D.",
            quote: "IronPulse didn't just change my body, it rewired my mindset. The 90-day program is brutal but the results are undeniable.",
            beforeImg: "/images/before_fat_guy.png",
            afterImg: "/images/after_fit_guy.png"
        },
        {
            id: 2,
            stats: "+5kg muscle",
            timeframe: "16 Weeks",
            name: "Aditya M.",
            quote: "I was stuck at a plateau for 2 years. The personalized macro coaching and strength programming broke me through it.",
            beforeImg: "/images/before_skinny_guy.png",
            afterImg: "/images/after_muscular_guy.png"
        }
    ];

    return (
        <section id="transformations" className="section transformations-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Real Results. <span className="text-gradient">Zero Excuses.</span></h2>
                    <p className="section-subtitle">Proof that our system works. These are real members who put in the work.</p>
                </div>

                <div className="transformations-wrapper">
                    {results.map((result) => (
                        <div key={result.id} className="transformation-card">
                            <div className="transformation-images">
                                <div className="img-container before">
                                    <span className="img-label">BEFORE</span>
                                    <img src={result.beforeImg} alt={`Before ${result.name}`} />
                                </div>
                                <div className="img-container after">
                                    <span className="img-label highlight">AFTER</span>
                                    <img src={result.afterImg} alt={`After ${result.name}`} />
                                </div>
                            </div>
                            <div className="transformation-info">
                                <h3>{result.name} <span className="timeframe">({result.timeframe})</span></h3>
                                <div className="stats-badge">{result.stats}</div>
                                <p>"{result.quote}"</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Transformations;
