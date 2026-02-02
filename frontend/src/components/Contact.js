import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'sonner';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error('Please fill all fields');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await axios.post(`${API}/inquiries`, formData);
      toast.success(t('messageSent'));
      setFormData({ name: '', email: '', phone: '', message: '' });
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
      console.error('Error submitting inquiry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      label: t('phone'),
      value: '+91 73250 08880',
      href: 'tel:+917325008880',
    },
    {
      icon: MapPin,
      label: t('address'),
      value: 'Pillar No-37, Near Devi Asthan Mandir, Yadavchak, Babadham, Patna, Bihar – 804453',
      href: 'https://maps.google.com/?q=H49G+CM,+Pakri,+Bihar',
    },
    {
      icon: Clock,
      label: t('businessHours'),
      value: 'Mon - Sat: 9:00 AM - 6:30 PM',
      subValue: 'Sunday: Closed',
    },
  ];

  return (
    <section 
      id="contact" 
      className="py-20 md:py-28 bg-white"
      data-testid="contact-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
            {t('contact')}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            {t('contactTitle')}
          </h2>
          <p className="text-lg text-slate-600">
            {t('contactSubtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="bg-slate-50 p-8 rounded-2xl">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-slate-900 mb-2">
                  Message Sent!
                </h3>
                <p className="text-slate-600">{t('messageSent')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t('yourName')}
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="h-12"
                    required
                    data-testid="contact-name-input"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {t('yourEmail')}
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@example.com"
                      className="h-12"
                      required
                      data-testid="contact-email-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {t('yourPhone')}
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="h-12"
                      required
                      data-testid="contact-phone-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t('yourMessage')}
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t('messagePlaceholder')}
                    rows={5}
                    required
                    data-testid="contact-message-input"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-white h-12 gap-2"
                  disabled={isSubmitting}
                  data-testid="contact-submit-btn"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? 'Sending...' : t('sendMessage')}
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl"
                  data-testid={`contact-info-${index}`}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">{info.label}</p>
                    {info.href ? (
                      <a 
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="font-medium text-slate-900 hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <>
                        <p className="font-medium text-slate-900">{info.value}</p>
                        {info.subValue && (
                          <p className="text-sm text-slate-500">{info.subValue}</p>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map */}
            <div className="map-container h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.123456789!2d85.5!3d25.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDM2JzAwLjAiTiA4NcKwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aashish Business Consultant Location"
                data-testid="google-map"
              ></iframe>
            </div>

            {/* Visit Office CTA */}
            <a
              href="https://maps.google.com/?q=H49G+CM,+Pakri,+Bihar"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full h-12 gap-2 border-2"
                data-testid="visit-office-btn"
              >
                <MapPin className="w-4 h-4" />
                {t('visitOffice')}
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
