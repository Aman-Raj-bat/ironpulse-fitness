import React from 'react';
import { MessageCircle } from 'lucide-react';
import './StickyCTA.css';

const StickyCTA = () => {
    return (
        <a href="https://wa.me/1234567890?text=Hi%2C%20I%20saw%20your%20website%20and%20want%20to%20book%20a%20free%20trial" target="_blank" rel="noreferrer" className="sticky-cta">
            <MessageCircle size={24} />
            <span className="sticky-text">Book Free Trial</span>
        </a>
    );
};

export default StickyCTA;
