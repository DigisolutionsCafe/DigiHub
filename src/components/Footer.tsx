import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, ArrowRight, ArrowUp } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const isMobile = useIsMobile();
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useLayoutEffect(() => {
    if (isMobile) return;

    const ctx = gsap.context(() => {
      // Create subtle parallax drifting on the huge closing wordmark
      if (wordmarkRef.current) {
        gsap.fromTo(
          wordmarkRef.current,
          { yPercent: 15 },
          {
            yPercent: -15,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, [isMobile]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const linksCompany = [
    { label: 'Work Collectibles', href: '#showcase' },
    { label: 'Design Principles', href: '#features' },
    { label: 'Rigging Standard', href: '#features' },
    { label: 'Process Pipeline', href: '#process' },
  ];

  const linksLegal = [
    { label: 'Terms of Use', href: '#terms' },
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Asset Licensing', href: '#licensing' },
    { label: 'AR Specifications', href: '#ar' },
  ];

  const linksSocial = [
    { label: 'ArtStation', href: 'https://artstation.com' },
    { label: 'Behance', href: 'https://behance.net' },
    { label: 'Figma Community', href: 'https://figma.com' },
    { label: 'Dribbble Mesh', href: 'https://dribbble.com' },
  ];

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative w-full bg-[#0D0D0F] pt-24 pb-8 sm:pb-12 px-4 sm:px-8 overflow-hidden border-t border-white/5 z-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        {/* Top Meta Columns Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Col 1: Brand Pitch & Back to Top */}
          <div className="lg:col-span-2 flex flex-col items-start select-none">
            <h3 className="font-anton text-3xl text-white uppercase tracking-wider mb-4">
              DIGIHUB
            </h3>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed mb-6">
              A luxury boutique agency forging collectible stylized 3D shapes, gaming toys, procedural materials, and interactive spatial WebGL interfaces.
            </p>
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-xs font-mono font-bold text-neutral-500 hover:text-[#6EB5FF] transition-colors focus:outline-none cursor-pointer"
              data-cursor="hover"
            >
              <span>BACK TO SUMMIT INDEX</span>
              <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>

          {/* Col 2: Company Navigation */}
          <div className="flex flex-col items-start select-none">
            <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-4">
              // STUDIO INDEX
            </h4>
            <div className="flex flex-col gap-3">
              {linksCompany.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-150"
                  data-cursor="hover"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Legal Index */}
          <div className="flex flex-col items-start select-none">
            <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-4">
              // LEGAL CONSTRAINTS
            </h4>
            <div className="flex flex-col gap-3">
              {linksLegal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-150"
                  data-cursor="hover"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 4: Social Connect & Newsletter */}
          <div className="flex flex-col items-start select-none">
            <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-4">
              // SOCIAL NETWORK
            </h4>
            <div className="flex flex-col gap-3 mb-8">
              {linksSocial.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-150"
                  data-cursor="hover"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter subscription form */}
        <div className="w-full max-w-md border-t border-white/5 pt-12 flex flex-col items-start">
          <span className="text-xs font-mono font-bold text-neutral-500 tracking-widest block mb-3 uppercase">
            // JOIN DIGITAL BROADCASTS
          </span>
          <form onSubmit={handleSubscribe} className="relative w-full flex items-center">
            <input
              type="email"
              placeholder="YOUR.ADDRESS@EMAIL.COM"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#17181B] border border-white/5 rounded-full px-5 py-3 text-xs text-white uppercase placeholder-neutral-600 focus:outline-none focus:border-[#6EB5FF] transition-all"
              required
            />
            <button
              type="submit"
              className="absolute right-1.5 p-2 bg-white hover:bg-[#6EB5FF] text-black rounded-full transition-colors focus:outline-none cursor-pointer"
              data-cursor="hover"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {subscribed && (
            <p className="text-[10px] font-mono text-[#6BBF7A] mt-2 uppercase tracking-wider animate-pulse">
              ✓ SUBSCRIBED. SECURE PORTAL DEPLOYED.
            </p>
          )}
        </div>

        {/* Closing massive visual display wordmark row */}
        <div className="relative w-full overflow-hidden select-none border-t border-white/5 pt-12">
          <div
            ref={wordmarkRef}
            className="font-anton text-[clamp(60px,18vw,260px)] leading-[0.8] text-white/[0.02] text-center uppercase tracking-tighter select-none pointer-events-none"
            style={{ willChange: 'transform' }}
          >
            DIGIHUB
          </div>
        </div>

        {/* Bottom Metadata copyright label row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 text-[11px] font-mono text-neutral-500 uppercase select-none">
          <p>© 2026 DIGIHUB STUDIO INC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4">
            <span>STRICT DESIGN GUIDELINES // CODE: D-617B20</span>
          </div>
        </div>

        {/* ═══ FOOTER SIGNATURE ═══ */}
        <div className="footer-signature mt-4">
          <span className="signature-text font-mono text-xs uppercase tracking-wider">Designed & developed by</span>
          <a
            href="https://digisolutionscafe.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="signature-link"
            data-cursor="hover"
          >
            <span className="dc-dot"></span>
            <span className="brand-name text-xs uppercase font-bold tracking-wider">DigisolutionsCafe</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
