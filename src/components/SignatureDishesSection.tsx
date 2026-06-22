import React, { useEffect, useRef } from 'react';
import { Flame } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const SignatureDishesSection: React.FC = () => {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-reveal');
            }, index * 100);
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case '重辣':
        return 'text-red-600';
      case '中辣':
        return 'text-orange-600';
      case '微辣':
        return 'text-yellow-600';
      default:
        return 'text-muted';
    }
  };

  return (
    <section id="menu" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="font-display italic text-sm text-accent uppercase tracking-widest mb-3">
            {siteContent.signatureDishes.overline}
          </p>
          <h2 className="font-serif font-bold text-4xl md:text-5xl text-primary tracking-tight mb-4">
            {siteContent.signatureDishes.heading}
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            {siteContent.signatureDishes.subtext}
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {siteContent.signatureDishes.dishes.map((dish, index) => (
            <div
              key={dish.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 opacity-0 ${
                dish.featured ? 'md:row-span-2' : ''
              }`}
              style={{ transform: 'translateY(30px)' }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <div
                  className={`relative ${
                    dish.featured ? 'aspect-[4/5]' : 'aspect-[4/3]'
                  } overflow-hidden`}
                >
                  <img
                    src={dish.image}
                    alt={dish.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-text/70 via-text/20 to-transparent opacity-80"></div>
                </div>

                {/* Badge */}
                {dish.badge && (
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                    {dish.badge}
                  </div>
                )}

                {/* Price Overlay */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-xl font-bold text-primary">{dish.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-serif font-bold text-2xl md:text-3xl text-text">
                    {dish.name}
                  </h3>
                  <div
                    className={`flex items-center gap-1 ${getSpiceLevelColor(
                      dish.spiceLevel
                    )}`}
                  >
                    <Flame size={18} />
                    <span className="text-sm font-medium">{dish.spiceLevel}</span>
                  </div>
                </div>

                <p className="text-base text-muted leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted mb-4">更多精彩菜品，欢迎到店品尝</p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                const offset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-dark transition-all duration-300 hover:-translate-y-0.5 shadow-md hover:shadow-lg"
          >
            立即预订座位
          </button>
        </div>
      </div>
    </section>
  );
};

export default SignatureDishesSection;
