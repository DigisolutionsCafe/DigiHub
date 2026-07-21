import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Animate mobile menu items when opened
  useEffect(() => {
    if (isMenuOpen) {
      gsap.fromTo(
        '.mobile-menu-item',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power4.out',
          delay: 0.2,
        }
      );
    }
  }, [isMenuOpen]);

  const navLinks = [
    { label: 'Work', href: '#showcase' },
    { label: 'Studio', href: '#features' },
    { label: 'Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
          isScrolled
            ? 'h-[72px] sm:h-20 bg-neutral-950/80 backdrop-blur-md border-b border-white/5'
            : 'h-20 sm:h-24 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="font-anton text-2xl sm:text-3xl text-white uppercase tracking-wider select-none focus:outline-none"
            data-cursor="hover"
          >
            DIGIHUB
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative group text-xs uppercase tracking-widest text-neutral-300 hover:text-white font-semibold transition-colors duration-200 select-none py-2"
                data-cursor="hover"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          {/* Let's Talk CTA (Desktop) */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="relative overflow-hidden inline-flex items-center justify-center px-6 py-3 border border-white/20 rounded-full font-sans text-xs uppercase font-bold tracking-widest text-white transition-colors duration-300 group hover:border-white"
              data-cursor="hover"
            >
              {/* Sliding background hover effect */}
              <span className="absolute inset-0 w-full h-full bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-[-1]" />
              <span className="group-hover:text-black transition-colors duration-300">Let's Talk</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white cursor-pointer hover:bg-white/5 transition-colors duration-200 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-neutral-950 z-[95] md:hidden flex flex-col justify-between px-6 py-24">
          {/* Top subtle geometric detail */}
          <div className="absolute top-8 left-6 text-[10px] uppercase tracking-widest text-neutral-500 font-mono font-bold select-none">
            DIGIHUB // NAVIGATION INDEX
          </div>

          <div className="flex flex-col gap-8 mt-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="mobile-menu-item font-anton text-5xl text-white uppercase tracking-tight hover:text-neutral-400 transition-colors duration-200 select-none"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="mobile-menu-item font-anton text-5xl text-neutral-400 uppercase tracking-tight hover:text-white transition-colors duration-200 select-none"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Footer Info */}
          <div className="mobile-menu-item text-neutral-500 text-xs font-mono select-none">
            <p>© 2026 DIGIHUB STUDIO. ALL RIGHTS RESERVED.</p>
            <p className="mt-1">PREMIUM 3D ASSETS & WEB EXPERIENCES.</p>
          </div>
        </div>
      )}
    </>
  );
}
