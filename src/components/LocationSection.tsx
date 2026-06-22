import React, { useEffect, useRef } from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const LocationSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-reveal');
          }
        });
      },
      { threshold: 0.2 }
    );

    if (contentRef.current) observer.observe(contentRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="location" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="font-display italic text-sm text-accent uppercase tracking-widest mb-3">
            {siteContent.location.overline}
          </p>
          <h2 className="font-serif font-bold text-4xl md:text-5xl text-primary tracking-tight mb-4">
            {siteContent.location.heading}
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            {siteContent.location.subtext}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left - Info Cards */}
          <div
            ref={contentRef}
            className="space-y-6 opacity-0"
            style={{ transform: 'translateY(30px)' }}
          >
            {/* Address Card */}
            <div className="bg-background rounded-2xl p-6 md:p-8 border border-border shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl text-text mb-2">
                    {siteContent.location.address.title}
                  </h3>
                  <p className="text-base text-muted leading-relaxed mb-1">
                    {siteContent.location.address.line1}
                  </p>
                  <p className="text-sm text-secondary">
                    {siteContent.location.address.line2}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-background rounded-2xl p-6 md:p-8 border border-border shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Clock className="text-primary" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl text-text mb-4">
                    {siteContent.location.hours.title}
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="font-semibold text-text mb-1">
                        {siteContent.location.hours.weekday.label}
                      </div>
                      <div className="text-sm text-muted">
                        {siteContent.location.hours.weekday.lunch}
                      </div>
                      <div className="text-sm text-muted">
                        {siteContent.location.hours.weekday.dinner}
                      </div>
                    </div>
                    <div className="pt-3 border-t border-border">
                      <div className="font-semibold text-text mb-1">
                        {siteContent.location.hours.weekend.label}
                      </div>
                      <div className="text-sm text-muted">
                        {siteContent.location.hours.weekend.hours}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-secondary">
                      ℹ️ {siteContent.location.hours.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-primary/5 rounded-2xl p-6 md:p-8 border border-primary/20 shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <Phone className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-xl text-text mb-2">电话预订</h3>
                  <a
                    href={`tel:${siteContent.location.phone}`}
                    className="text-2xl font-bold text-primary hover:text-primary-dark transition-colors"
                  >
                    {siteContent.location.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Image */}
          <div
            ref={imageRef}
            className="opacity-0"
            style={{ transform: 'translateY(30px)' }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={siteContent.location.image}
                alt={siteContent.location.imageAlt}
                className="w-full aspect-[4/3] object-cover"
              />
              {/* Overlay with gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-text/30 to-transparent"></div>
              
              {/* Floating Info Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted mb-1">今日营业</div>
                    <div className="font-bold text-primary">11:00 - 22:00</div>
                  </div>
                  <button
                    onClick={() => {
                      const element = document.getElementById('contact');
                      if (element) {
                        const offset = 80;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition =
                          elementPosition + window.pageYOffset - offset;
                        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                      }
                    }}
                    className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary-dark transition-colors"
                  >
                    立即预订
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
