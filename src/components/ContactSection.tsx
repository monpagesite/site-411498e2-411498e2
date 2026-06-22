import React, { useEffect, useRef } from 'react';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ContactSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);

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

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="font-display italic text-sm text-accent uppercase tracking-widest mb-3">
            {siteContent.contact.overline}
          </p>
          <h2 className="font-serif font-bold text-4xl md:text-5xl text-primary tracking-tight mb-4">
            {siteContent.contact.heading}
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            {siteContent.contact.subtext}
          </p>
        </div>

        {/* Contact Card */}
        <div
          ref={contentRef}
          className="max-w-4xl mx-auto opacity-0"
          style={{ transform: 'translateY(30px)' }}
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-border">
            {/* Top Section - Primary Actions */}
            <div className="bg-gradient-to-br from-primary to-primary-dark p-8 md:p-12 text-white">
              <div className="text-center mb-8">
                <h3 className="text-3xl md:text-4xl font-serif font-bold mb-3">
                  立即联系我们
                </h3>
                <p className="text-white/90 text-lg">
                  {siteContent.contact.note}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a
                  href={`tel:${siteContent.contact.phone}`}
                  className="group flex items-center justify-center gap-3 bg-white text-primary px-8 py-5 rounded-2xl font-semibold text-lg hover:bg-white/95 transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  <Phone size={24} />
                  {siteContent.contact.ctaPrimary}
                </a>
                <button
                  onClick={() => window.open(siteContent.footer.contact.address, '_blank')}
                  className="group flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-5 rounded-2xl font-semibold text-lg hover:bg-white/20 transition-all duration-300"
                >
                  <MapPin size={24} />
                  {siteContent.contact.ctaSecondary}
                </button>
              </div>
            </div>

            {/* Bottom Section - Contact Details */}
            <div className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-text mb-2">电话预订</h4>
                    <a
                      href={`tel:${siteContent.contact.phone}`}
                      className="text-primary font-semibold text-xl hover:text-primary-dark transition-colors"
                    >
                      {siteContent.contact.phone}
                    </a>
                    <p className="text-sm text-muted mt-1">营业时间内随时接听</p>
                  </div>
                </div>

                {/* WeChat */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <MessageCircle className="text-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-text mb-2">微信预订</h4>
                    <p className="text-secondary font-semibold text-xl">
                      {siteContent.contact.wechat}
                    </p>
                    <p className="text-sm text-muted mt-1">添加微信在线预订</p>
                  </div>
                </div>
              </div>

              {/* Popular Times Notice */}
              <div className="mt-8 pt-8 border-t border-border">
                <div className="flex items-start gap-3 bg-accent/5 rounded-xl p-4">
                  <Clock className="text-accent flex-shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-sm font-medium text-text mb-1">
                      ⏰ 温馨提示
                    </p>
                    <p className="text-sm text-muted">
                      {siteContent.contact.popularTimes}，建议提前预订以免等位
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-white rounded-xl p-6 text-center shadow-md border border-border">
              <div className="text-3xl mb-2">🔥</div>
              <div className="font-bold text-text mb-1">每日限量</div>
              <div className="text-sm text-muted">部分招牌菜限量供应</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-md border border-border">
              <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
              <div className="font-bold text-text mb-1">家庭聚餐</div>
              <div className="text-sm text-muted">10人以上请提前预订</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-md border border-border">
              <div className="text-3xl mb-2">🎉</div>
              <div className="font-bold text-text mb-1">宴席定制</div>
              <div className="text-sm text-muted">支持生日宴、聚会定制</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
