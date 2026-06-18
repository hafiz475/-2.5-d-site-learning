import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollToPlugin);

const NAV_LINKS = [
  { label: 'MAIN', target: '#hero' },
  { label: 'OFFERING', target: '#skills' },
  { label: 'CASE', target: '#experience' },
  { label: 'RATES', target: '#projects' },
  { label: 'CREW', target: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (target: string) => {
    setMobileOpen(false);
    const el = document.querySelector(target);
    if (el) {
      gsap.to(window, {
        duration: 1.4,
        scrollTo: { y: el, offsetY: 0 },
        ease: 'power3.inOut',
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-10 h-14">
        {/* Logo */}
        <button
          onClick={() => handleNav('#hero')}
          className={`text-[11px] font-bold tracking-[0.3em] uppercase transition-colors duration-500 ${
            scrolled ? 'text-neutral-900' : 'text-white'
          }`}
        >
          COGNITRA
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.target)}
              className={`text-[10px] font-medium tracking-[0.2em] uppercase transition-colors duration-500 hover:opacity-60 ${
                scrolled ? 'text-neutral-600' : 'text-white/70'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 transition-colors ${
            scrolled ? 'text-neutral-900' : 'text-white'
          }`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute top-14 left-0 right-0 bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col py-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.target)}
              className="text-[11px] font-medium tracking-[0.2em] uppercase text-neutral-700 py-3 px-8 text-left hover:bg-neutral-50 transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
