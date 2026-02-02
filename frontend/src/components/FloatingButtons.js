import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export const FloatingButtons = () => {
  return (
    <div className="floating-buttons" data-testid="floating-buttons">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917325008880?text=Hello%2C%20I%20need%20business%20consultation"
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        data-testid="floating-whatsapp-btn"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>

      {/* Call Button with Pulse */}
      <a
        href="tel:+917325008880"
        className="relative w-14 h-14 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        data-testid="floating-call-btn"
        aria-label="Call Now"
      >
        {/* Pulse Ring */}
        <span className="call-button-ring"></span>
        <Phone className="w-6 h-6 text-white relative z-10" />
      </a>
    </div>
  );
};
