import { FadeUp } from './FadeUp';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Globe,
} from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

gsap.registerPlugin(ScrollToPlugin);

export function FooterSection() {
  const scrollToTop = () => {
    gsap.to(window, {
      duration: 1.8,
      scrollTo: 0,
      ease: 'power3.inOut',
    });
  };

  return (
    <footer id="contact" className="relative bg-neutral-950 text-white">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <FadeUp>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.1] tracking-tight uppercase">
              LET'S BUILD
              <br />
              SOMETHING TOGETHER
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <a
              href="mailto:rahmanhafiz.mohammed@gmail.com"
              className="inline-flex items-center px-8 py-3 text-[11px] font-semibold tracking-[0.15em] uppercase border-2 border-white rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              GET IN TOUCH
            </a>
          </FadeUp>
        </div>
      </div>

      {/* Info grid */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Contact */}
          <FadeUp>
            <div>
              <h4 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-neutral-500 mb-5">
                Contact
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:rahmanhafiz.mohammed@gmail.com"
                    className="flex items-center gap-2.5 text-xs text-neutral-400 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    rahmanhafiz.mohammed@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+918754274815"
                    className="flex items-center gap-2.5 text-xs text-neutral-400 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    +91 87542 74815
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-neutral-400">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  Chennai, India
                </li>
              </ul>
            </div>
          </FadeUp>

          {/* Links */}
          <FadeUp delay={0.1}>
            <div>
              <h4 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-neutral-500 mb-5">
                Links
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://github.com/hafiz475"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-xs text-neutral-400 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 shrink-0" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/hafiz-webdeveloper/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-xs text-neutral-400 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 shrink-0" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://hafiz475.github.io/MY_LIFE_JOURNEY_3d/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-xs text-neutral-400 hover:text-white transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    3D Portfolio
                  </a>
                </li>
              </ul>
            </div>
          </FadeUp>

          {/* Education */}
          <FadeUp delay={0.2}>
            <div>
              <h4 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-neutral-500 mb-5">
                Education
              </h4>
              <p className="text-xs text-neutral-400 leading-[1.7]">
                B.E. Mechanical Engineering
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Sri Sairam Engineering College
              </p>
              <p className="text-[10px] text-neutral-600 mt-1">
                2015 — 2019 · 75%
              </p>
            </div>
          </FadeUp>

          {/* Brand */}
          <FadeUp delay={0.3}>
            <div>
              <h4 className="text-[10px] font-semibold tracking-[0.25em] uppercase text-neutral-500 mb-5">
                Brand
              </h4>
              <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-white/80 mb-2">
                COGNITRA
              </p>
              <p className="text-xs text-neutral-500 leading-[1.7]">
                Where visual storytelling meets cutting-edge digital execution.
              </p>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-5 flex items-center justify-between">
          <p className="text-[10px] text-neutral-600 tracking-wider">
            © {new Date().getFullYear()} J Md Hafizur Rahman. All rights
            reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
