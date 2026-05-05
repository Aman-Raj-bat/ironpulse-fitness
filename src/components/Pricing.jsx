import React from 'react';
import { Check } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
    const plans = [
        {
            name: "Basic",
            price: "₹3,999",
            period: "/month",
            features: ["Open Gym Access", "Basic Equipment Use", "Locker Room Access", "Free Wi-Fi"],
            isPopular: false
        },
        {
            name: "Standard",
            price: "₹5,999",
            period: "/month",
            features: ["All Basic Features", "Group Fitness Classes", "1 PT Session / Month", "Nutrition Guide"],
            isPopular: true
        },
        {
            name: "Premium",
            price: "₹9,999",
            period: "/month",
            features: ["All Standard Features", "Unlimited PT Sessions", "Custom Meal Plans", "Recovery Spa Access"],
            isPopular: false
        }
    ];

    return (
        <section id="pricing" className="section pricing-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Invest in <span className="text-gradient">Yourself</span></h2>
                    <p className="section-subtitle">Transparent pricing. Elite facilities. Pick your plan.</p>
                    <div style={{ marginTop: '1rem', color: 'var(--accent-red)', fontWeight: 'bold', animation: 'fadeInUp 1s ease infinite alternate' }}>
                        Only 3 spots remaining for standard plans this month!
                    </div>
                </div>

                <div className="pricing-grid">
                    {plans.map((plan, index) => (
                        <div key={index} className={`pricing-card ${plan.isPopular ? 'popular' : ''}`}>
                            {plan.isPopular && <div className="popular-badge">Most Popular</div>}
                            <h3>{plan.name}</h3>
                            <div className="price">
                                <span className="amount">{plan.price}</span>
                                <span className="period">{plan.period}</span>
                            </div>
                            <ul className="features-list">
                                {plan.features.map((feature, fIndex) => (
                                    <li key={fIndex}>
                                        <Check size={20} className="check-icon" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <button className={plan.isPopular ? "btn-primary full-width" : "btn-secondary full-width"}>
                                Choose Plan
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
