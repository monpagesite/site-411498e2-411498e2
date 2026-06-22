import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const scrollToSection = (href: string) => {
    const sectionId = href.replace('#', '');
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-text text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <button onClick={scrollToTop} className="group text-left">
              <div className="font-serif font-bold text-2xl text-primary mb-2 group-hover:text-accent transition-colors">
                {siteContent.footer.logoMain}
              </div>
              <div className="text-sm text-white/80 italic font-display mb-4">
                {siteContent.footer.logoSub}
              </div>
            </button>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {siteContent.footer.tagline}
            </p>
            <div className="flex items-center gap-2 text-accent">
              <span className="text-2xl">⭐⭐⭐⭐⭐</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">
              {siteContent.footer.quickLinks.title}
            </h3>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.links.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">
              {siteContent.footer.contact.title}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="text-primary flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <a
                    href={`tel:${siteContent.footer.contact.phone}`}
                    className="text-white/90 hover:text-primary transition-colors text-sm font-medium"
                  >
                    {siteContent.footer.contact.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-primary flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-white/70 text-sm">
                    {siteContent.footer.contact.address}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="text-primary flex-shrink-0 mt-0.5 text-base">💬</div>
                <div>
                  <p className="text-white/70 text-sm">
                    微信: {siteContent.footer.contact.wechat}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white">
              {siteContent.footer.hours.title}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock className="text-primary flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-white/90 text-sm font-medium mb-1">
                    {siteContent.footer.hours.weekday}
                  </p>
                  <p className="text-white/70 text-sm">
                    {siteContent.footer.hours.weekend}
                  </p>
                </div>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-white/50 text-xs leading-relaxed">
                {siteContent.footer.builtWith}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              {siteContent.footer.copyright}
            </p>
            <button
              onClick={scrollToTop}
              className="text-white/60 hover:text-primary transition-colors text-sm font-medium"
            >
              返回顶部 ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
