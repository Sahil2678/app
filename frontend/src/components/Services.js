import React from 'react';
import { Briefcase, Rocket, PiggyBank, FileText, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Briefcase,
      title: t('service1Title'),
      description: t('service1Desc'),
      color: 'bg-blue-100',
      iconColor: 'text-primary',
    },
    {
      icon: Rocket,
      title: t('service2Title'),
      description: t('service2Desc'),
      color: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      icon: PiggyBank,
      title: t('service3Title'),
      description: t('service3Desc'),
      color: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      icon: FileText,
      title: t('service4Title'),
      description: t('service4Desc'),
      color: 'bg-amber-100',
      iconColor: 'text-amber-600',
    },
  ];

  return (
    <section 
      id="services" 
      className="py-20 md:py-28 bg-white"
      data-testid="services-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
            {t('services')}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            {t('servicesTitle')}
          </h2>
          <p className="text-lg text-slate-600">
            {t('servicesSubtitle')}
          </p>
        </div>

        {/* Services Grid - Bento Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card bg-white border border-slate-200 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 group"
              data-testid={`service-card-${index}`}
            >
              <div className="flex flex-col h-full">
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                </div>
                
                <h3 className="font-heading text-xl md:text-2xl font-semibold text-slate-900 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed flex-grow">
                  {service.description}
                </p>
                
                <div className="mt-6 flex items-center text-primary font-medium group-hover:gap-3 gap-2 transition-all duration-300">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Image */}
        <div className="mt-16">
          <div className="relative rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-709109566523-c2f76375dc0b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBmaW5hbmNpYWwlMjBhZHZpc29yJTIwZXhwbGFpbmluZyUyMGNoYXJ0JTIwdG8lMjBjbGllbnR8ZW58MHx8fHwxNzcwMDA5MTAxfDA&ixlib=rb-4.1.0&q=85"
              alt="Financial Consulting Session"
              className="w-full h-64 md:h-80 object-cover"
              data-testid="services-image"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/70 to-transparent flex items-center">
              <div className="p-8 md:p-12 max-w-lg">
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
                  Expert Financial Guidance
                </h3>
                <p className="text-white/80 text-lg">
                  We help businesses make informed decisions with data-driven insights and strategic planning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
