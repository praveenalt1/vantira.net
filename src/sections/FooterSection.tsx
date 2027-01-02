import React, { useState } from 'react';
import { Check, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Container } from '../components/Container';
import { Logo } from '../components/Logo';
import { COMPANY_INFO } from '../data/enterpriseData';

interface FooterSectionProps {
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenLegal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { pathname } = useLocation();
  const getSectionHref = (id: string) =>
    pathname.replace(/\/+$/, '') === '/product' ? `/#${id}` : `#${id}`;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-ink-900 text-stone-300 pt-16 pb-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <Logo showSubtitle />

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Vantira transforms industrial maintenance with intelligent equipment insights,
              proactive failure tracking, and streamlined asset workflows, helping businesses build
              more reliable and efficient operations.
            </p>

            <form onSubmit={handleSubscribe} className="max-w-sm pt-1">
              <label
                htmlFor="footer-newsletter"
                className="block font-mono text-[10px] uppercase tracking-wider text-stone-400 mb-2"
              >
                Reliability Updates
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter work email"
                  className="flex-1 rounded-full border border-stone-700 bg-ink-800 px-4 py-2 text-xs text-white placeholder:text-stone-500 focus:border-limevolt-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-limevolt-400 px-5 py-2 text-xs font-semibold text-ink-900 hover:bg-limevolt-300 transition-colors"
                >
                  {subscribed ? <Check className="h-4 w-4" /> : 'Subscribe'}
                </button>
              </div>
              {subscribed && (
                <p className="mt-1.5 text-xs text-limevolt-400">
                  Subscribed to Vantira product updates.
                </p>
              )}
            </form>
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Product
            </h3>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href={getSectionHref('features')} className="hover:text-limevolt-400">Features</a></li>
              <li><a href={getSectionHref('demo')} className="hover:text-limevolt-400">Interactive Demo</a></li>
              <li><a href={getSectionHref('pricing')} className="hover:text-limevolt-400">Pricing</a></li>
              <li><a href={getSectionHref('faq')} className="hover:text-limevolt-400">FAQ</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Company
            </h3>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href={getSectionHref('about')} className="hover:text-limevolt-400">About Us</a></li>
              <li><a href={getSectionHref('team')} className="hover:text-limevolt-400">Leadership</a></li>
              <li><a href={getSectionHref('testimonials')} className="hover:text-limevolt-400">Testimonials</a></li>
              <li><a href={getSectionHref('contact')} className="hover:text-limevolt-400">Contact</a></li>
            </ul>
          </div>

          {/* Global Offices */}
          <div className="lg:col-span-4 space-y-3 text-xs text-stone-400">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Global Offices
            </h3>
            <div>
              <p className="text-stone-200 font-medium">{COMPANY_INFO.slEntity}</p>
              <p>{COMPANY_INFO.slAddress}</p>
              <p className="text-limevolt-400 font-mono">{COMPANY_INFO.slPhone}</p>
            </div>
            <div>
              <p className="text-stone-200 font-medium">{COMPANY_INFO.usaEntity}</p>
              <p>{COMPANY_INFO.usaAddress}</p>
              <p className="text-limevolt-400 font-mono">{COMPANY_INFO.usaPhone}</p>
            </div>
            <div className="pt-1 flex flex-wrap items-center gap-2">
              {[
                { label: 'Facebook', icon: <Facebook className="h-3.5 w-3.5" /> },
                { label: 'LinkedIn', icon: <Linkedin className="h-3.5 w-3.5" /> },
                { label: 'Instagram', icon: <Instagram className="h-3.5 w-3.5" /> },
                { label: 'YouTube', icon: <Youtube className="h-3.5 w-3.5" /> },
                {
                  label: 'F6S',
                  icon: (
                    <span className="text-[9px] font-bold leading-none tracking-tight">
                      F6S
                    </span>
                  ),
                },
                {
                  label: 'Medium',
                  icon: (
                    <span className="font-serif text-[11px] font-bold leading-none">
                      M
                    </span>
                  ),
                },
                {
                  label: 'Crunchbase',
                  icon: (
                    <span className="text-[9px] font-bold leading-none tracking-tight">
                      cb
                    </span>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={getSectionHref('contact')}
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-700 bg-ink-800 text-stone-400 hover:text-limevolt-400 hover:border-limevolt-400 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>&copy; 2026 Vantira. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
};
