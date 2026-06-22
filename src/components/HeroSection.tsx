import React, { useEffect, useRef } from 'react';
import { Phone, ChefHat, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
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

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="bg-background py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent text-secondary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <ChefHat size={16} />
              {siteContent.hero.badge}
            </div>

            {/* Headline */}
            <h1 className="font-serif font-bold leading-[1.1] tracking-tight mb-6">
              <div className="text-5xl md:text-7xl text-text mb-2">
                {siteContent.hero.headline.line1}
              </div>
              <div
                className="text-5xl md:text-7xl"
                style={{
                  background: 'linear-gradient(135deg, #C41E3A 0%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {siteContent.hero.headline.line2}
              </div>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-muted leading-relaxed max-w-[480px] mb-8">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => scrollToSection('contact')}
                className="group flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-dark transition-all duration-300 hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                <Phone size={20} />
                {siteContent.hero.primaryCta}
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="group flex items-center justify-center gap-2 bg-white border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary hover:text-white transition-all duration-300"
              >
                {siteContent.hero.secondaryCta}
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>

            {/* Trust Indicator */}
            <p className="text-sm text-muted">{siteContent.hero.trustIndicator}</p>
          </div>

          {/* Right Column - Image */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div
              ref={imageRef}
              className="relative opacity-0 transition-all duration-800"
              style={{ transform: 'scale(0.95)' }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={siteContent.hero.heroImage}
                  alt={siteContent.hero.heroImageAlt}
                  className="w-full aspect-[4/3] object-cover"
                />
                {/* Today Special Badge */}
                <div className="absolute bottom-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                  {siteContent.hero.todaySpecial}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
