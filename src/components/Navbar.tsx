import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrollPosition } from '../hooks/useScrollProgress';
import { Container } from './Container';
import { Logo } from './Logo';

const SECTION_IDS = ['hero', ...NAV_ITEMS.map((item) => item.id)];
const PRODUCT_SECTION_IDS = ['product-overview', 'core-modules', 'workspace-preview'];
const PRODUCT_NAV_TARGETS: Record<string, string> = {
  about: 'product-overview',
  features: 'core-modules',
  demo: 'workspace-preview',
  pricing: 'pricing',
  contact: 'contact',
};

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isProductPage = pathname.replace(/\/+$/, '') === '/product';
  const activeId = useActiveSection(isProductPage ? PRODUCT_SECTION_IDS : SECTION_IDS);
  const scrollY = useScrollPosition();
  const isScrolledPastHero = scrollY > 560;

  const getNavHref = (id: string) => {
    if (!isProductPage) return `#${id}`;
    const target = PRODUCT_NAV_TARGETS[id] ?? id;
    return target === 'pricing' || target === 'contact' ? `/#${target}` : `#${target}`;
  };

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleProductNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    if (!isProductPage) {
      handleLinkClick();
      return;
    }

    const targetId = PRODUCT_NAV_TARGETS[id] ?? id;
    if (targetId === 'pricing' || targetId === 'contact') {
      handleLinkClick();
      return;
    }

    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', `#${targetId}`);
    handleLinkClick();
  };

  return (
    <header
      className={`fixed z-50 transition-all duration-300 ${
        isScrolledPastHero
          ? 'top-3 sm:top-4 inset-x-0 px-4 sm:px-6 pointer-events-none'
          : 'top-0 inset-x-0 bg-gradient-to-b from-black/45 to-transparent text-white'
      }`}
    >
      {/* Top-Right Limevolt Accent Line (Hidden in Capsule Mode) */}
      {!isScrolledPastHero && (
        <div className="h-[3px] w-full flex justify-end" aria-hidden="true">
          <div className="h-full w-3/5 bg-gradient-to-r from-limevolt-400/70 via-limevolt-400 to-limevolt-500" />
        </div>
      )}

      <div
        className={`mx-auto transition-all duration-300 ${
          isScrolledPastHero
            ? 'pointer-events-auto max-w-4xl rounded-full bg-ink-900/95 backdrop-blur-xl border border-stone-700/80 text-white shadow-[0_18px_45px_-12px_rgba(17,18,16,0.55)] px-4 sm:px-6'
            : 'max-w-7xl px-4 sm:px-6 lg:px-8'
        }`}
      >
        <nav
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolledPastHero ? 'h-14' : 'h-16'
          }`}
          aria-label="Primary Navigation"
        >
          {/* Left: Custom Vantira Industrial Emblem + Brand Wordmark */}
          <Logo />

          {/* Right: Uppercase Nav Links + Search & User Icons */}
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-5">
              {NAV_ITEMS.map((item) => {
                const isActive = isProductPage
                  ? activeId === PRODUCT_NAV_TARGETS[item.id]
                  : activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={getNavHref(item.id)}
                    onClick={(event) => handleProductNavClick(event, item.id)}
                    className={`relative py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-limevolt-underline"
                        className="absolute bottom-0 inset-x-0 h-[2px] bg-limevolt-400"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Product Page CTA Button */}
            <div className="hidden sm:flex items-center pl-3 border-l border-white/20">
              <a
                href="/product"
                className="inline-flex items-center gap-1.5 rounded-full bg-limevolt-400 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-900 hover:bg-limevolt-300 transition-colors shadow-sm"
              >
                <span>Product</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className={`lg:hidden overflow-hidden bg-ink-900/95 backdrop-blur-xl pointer-events-auto ${
              isScrolledPastHero
                ? 'mx-auto max-w-4xl mt-2 rounded-2xl border border-stone-700/80 shadow-2xl'
                : 'border-b border-stone-800'
            }`}
          >
            <Container className="py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = isProductPage
                  ? activeId === PRODUCT_NAV_TARGETS[item.id]
                  : activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={getNavHref(item.id)}
                    onClick={(event) => handleProductNavClick(event, item.id)}
                    className={`block px-3.5 py-2.5 text-xs font-medium uppercase tracking-wider rounded-lg transition-colors ${
                      isActive
                        ? 'text-limevolt-400 bg-white/10'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-3 border-t border-stone-800">
                <a
                  href={getNavHref('contact')}
                  onClick={handleLinkClick}
                  className="block text-center py-2.5 rounded-full bg-limevolt-400 hover:bg-limevolt-300 text-ink-900 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Book a Demo
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
