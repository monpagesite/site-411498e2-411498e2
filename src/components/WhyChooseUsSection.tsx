import React, { useEffect, useRef } from 'react';
import { ChefHat, Leaf, Flame, Heart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  ChefHat: ChefHat,
  Leaf: Leaf,
  Flame: Flame,
  Heart: Heart,
};

const WhyChooseUsSection: React.FC = () => {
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

  return (
    <section id="about" className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="font-display italic text-sm text-accent uppercase tracking-widest mb-3">
            {siteContent.whyChooseUs.overline}
          </p>
          <h2 className="font-serif font-bold text-4xl md:text-5xl text-primary tracking-tight mb-4">
            {siteContent.whyChooseUs.heading}
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            {siteContent.whyChooseUs.subtext}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {siteContent.whyChooseUs.features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <div
                key={feature.id}
                ref={(el) => (cardsRef.current[index] = el)}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 opacity-0 border border-border hover:border-primary/20"
                style={{ transform: 'translateY(30px)' }}
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-2xl mb-6 group-hover:bg-primary/20 transition-colors">
                  <IconComponent className="text-primary" size={28} />
                </div>

                {/* Title */}
                <h3 className="font-serif font-bold text-2xl md:text-3xl text-text mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-base text-muted leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Highlight */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-secondary font-medium">
                    ✓ {feature.highlight}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Trust Section */}
        <div className="mt-12 md:mt-16 text-center">
          <div className="inline-block bg-white rounded-2xl px-8 py-6 shadow-md border border-border">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-1">20+</div>
                <div className="text-sm text-muted">年经验</div>
              </div>
              <div className="hidden md:block w-px h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-1">100+</div>
                <div className="text-sm text-muted">每日客流</div>
              </div>
              <div className="hidden md:block w-px h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-1">50+</div>
                <div className="text-sm text-muted">招牌菜品</div>
              </div>
              <div className="hidden md:block w-px h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-1">⭐⭐⭐⭐⭐</div>
                <div className="text-sm text-muted">本地评价</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
