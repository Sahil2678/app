import React from 'react';
import { Phone, MessageCircle, Star, Users, Award } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../context/LanguageContext';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section 
      id="home" 
      className="min-h-screen pt-20 md:pt-0 flex items-center bg-white"
      data-testid="hero-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 stagger-children">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full border border-amber-200">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < 5 ? 'fill-amber-500 text-amber-500' : 'text-slate-300'}`} 
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-amber-800">
                4.7 {t('rating')} • 42+ {t('happyClients')}
              </span>
            </div>

            {/* Heading */}
            <div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                {t('heroTitle')}
              </h1>
              <p className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-primary mt-2">
                {t('heroSubtitle')}
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              {t('heroDescription')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white h-14 px-8 text-lg gap-2 btn-shine"
                  data-testid="hero-consultation-btn"
                >
                  <Phone className="w-5 h-5" />
                  {t('getConsultation')}
                </Button>
              </a>
              <a 
                href="https://wa.me/917325008880?text=Hello%2C%20I%20need%20business%20consultation" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto h-14 px-8 text-lg gap-2 border-2 border-green-600 text-green-600 hover:bg-green-50"
                  data-testid="hero-whatsapp-btn"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t('whatsappChat')}
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">500+</p>
                  <p className="text-sm text-slate-600">{t('happyClients')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                  <Award className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">10+</p>
                  <p className="text-sm text-slate-600">{t('yearsExperience')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="hero-image-container rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1681165558305-6e65c7e85d51?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0JTIwc21pbGluZyUyMG9mZmljZXxlbnwwfHx8fDE3NzAwMDkxMTB8MA&ixlib=rb-4.1.0&q=85"
                alt="Aashish Business Consultant"
                className="w-full h-auto object-cover"
                data-testid="hero-image"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border animate-float hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Call us at</p>
                  <p className="font-semibold text-slate-900">+91 73250 08880</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
