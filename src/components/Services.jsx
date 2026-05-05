import React from 'react';
import { Target, Dumbbell, Users } from 'lucide-react';
import './Services.css';

const Services = () => {
    const services = [
        {
            id: 1,
            icon: <Target size={40} className="service-icon" />,
            title: "Weight Loss",
            description: "Shed stubborn fat with high-intensity interval training and personalized nutrition coaching designed for rapid, sustainable results."
        },
        {
            id: 2,
            icon: <Dumbbell size={40} className="service-icon" />,
            title: "Muscle Gain",
            description: "Build explosive power and dense muscle with our progressive overload strength programs and elite equipment."
        },
        {
            id: 3,
            icon: <Users size={40} className="service-icon" />,
            title: "Personal Training",
            description: "1-on-1 elite coaching holding you accountable. Expert form correction, custom macro plans, and unrelenting motivation."
        }
    ];

    return (
        <section id="services" className="section services-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Forge Your <span className="text-gradient">Discipline</span></h2>
                    <p className="section-subtitle">We don't do average. Choose your path to greatness.</p>
                </div>

                <div className="services-grid">
                    {services.map(service => (
                        <div key={service.id} className="service-card">
                            <div className="icon-wrapper">
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
