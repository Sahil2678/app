import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const About = () => {
  const { t } = useLanguage();

  const points = [
    t('aboutPoint1'),
    t('aboutPoint2'),
    t('aboutPoint3'),
    t('aboutPoint4'),
  ];

  return (
    <section 
      id="about" 
      className="py-20 md:py-28 bg-slate-50"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/7433860/pexels-photo-7433860.jpeg"
                alt="Business Team Meeting"
                className="w-full h-auto object-cover"
                data-testid="about-image"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full bg-primary/10 rounded-2xl"></div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
                {t('about')}
              </p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
                {t('aboutTitle')}
              </h2>
            </div>

            <p className="text-lg text-slate-600 leading-relaxed">
              {t('aboutDescription')}
            </p>

            <ul className="space-y-4">
              {points.map((point, index) => (
                <li 
                  key={index} 
                  className="flex items-center gap-3"
                  data-testid={`about-point-${index}`}
                >
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{point}</span>
                </li>
              ))}
            </ul>

            {/* Experience badge */}
            <div className="flex items-center gap-6 pt-4">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">10+</p>
                <p className="text-sm text-slate-600">{t('yearsExperience')}</p>
              </div>
              <div className="w-px h-16 bg-slate-300"></div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary">500+</p>
                <p className="text-sm text-slate-600">{t('happyClients')}</p>
              </div>
              <div className="w-px h-16 bg-slate-300"></div>
              <div className="text-center">
                <p className="text-4xl font-bold text-amber-600">4.7</p>
                <p className="text-sm text-slate-600">{t('rating')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
