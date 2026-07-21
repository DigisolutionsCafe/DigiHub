import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { THEME } from '../data/images';

export default function CTABanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const magneticButtonRef = useRef<HTMLButtonElement>(null);
  const decorativeBlobRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Slow continuous background color shift loop
      const colors = THEME.map((t) => t.bg);
      const bgTl = gsap.timeline({ repeat: -1 });

      colors.forEach((color, idx) => {
        bgTl.to(containerRef.current, {
          backgroundColor: color,
          duration: 4.5,
          ease: 'power1.inOut',
        });
      });

      // 2. Slow floating 3D decorative shape continuous rotation
      if (decorativeBlobRef.current) {
        gsap.to(decorativeBlobRef.current, {
          rotateY: 360,
          rotateX: 180,
          duration: 12,
          repeat: -1,
          ease: 'none',
        });

        gsap.fromTo(
          decorativeBlobRef.current,
          { y: -15 },
          {
            y: 15,
            duration: 3,
            yoyo: true,
            repeat: -1,
            ease: 'power1.inOut',
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 3. Magnetic Button Interaction Logic
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticButtonRef.current;
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    // Calculate mouse offset from button center
    const dx = e.clientX - btnCenterX;
    const dy = e.clientY - btnCenterY;

    // Limit maximum pull distance to 35px
    const maxPull = 35;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const pullX = (dx / (distance || 1)) * Math.min(distance * 0.4, maxPull);
    const pullY = (dy / (distance || 1)) * Math.min(distance * 0.4, maxPull);

    gsap.to(btn, {
      x: pullX,
      y: pullY,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const btn = magneticButtonRef.current;
    if (!btn) return;

    // Reset button position smoothly
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1.1, 0.4)',
    });
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      className="relative w-full py-32 sm:py-48 px-4 sm:px-8 overflow-hidden z-20 flex flex-col items-center justify-center text-center transition-all"
      style={{
        backgroundColor: THEME[0].bg,
        perspective: 1200,
      }}
    >
      {/* Film grain layer to keep matching aesthetic with Hero */}
      <div className="absolute inset-0 bg-[#0D0D0F]/15 pointer-events-none select-none z-10" />

      {/* Floating 3D Blob Decoration */}
      <div
        ref={decorativeBlobRef}
        className="absolute top-12 right-12 w-48 h-48 bg-white/10 rounded-[35%_65%_70%_30%_/_50%_60%_40%_50%] border border-white/20 blur-sm pointer-events-none select-none hidden lg:block"
        style={{
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      />

      <div className="max-w-4xl mx-auto flex flex-col items-center select-none relative z-20">
        <span className="text-xs font-mono font-extrabold tracking-[0.25em] text-white/90 uppercase block mb-4">
          // INITIATE COLLABORATION
        </span>

        <h2 className="font-anton text-[48px] sm:text-[100px] text-white leading-none uppercase tracking-tight max-w-3xl drop-shadow-lg">
          LET'S BUILD SOMETHING 3D
        </h2>

        <p className="text-white/80 text-sm sm:text-base max-w-md mt-6 leading-relaxed font-sans mb-12 font-medium">
          Whether you need premium virtual web collectibles, game ready optimized rigs, or physical figurine builds — our masters are prepared.
        </p>

        {/* Magnetic Button */}
        <button
          ref={magneticButtonRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="relative inline-flex items-center gap-3 bg-white text-black font-anton text-lg sm:text-2xl px-8 py-5 sm:px-12 sm:py-7 rounded-full shadow-2xl transition-all duration-150 select-none cursor-pointer focus:outline-none"
          style={{
            transformStyle: 'preserve-3d',
            willChange: 'transform',
            boxShadow: isHovered
              ? '0 30px 60px rgba(0,0,0,0.4), 0 0 40px rgba(255,255,255,0.6)'
              : '0 20px 40px rgba(0,0,0,0.25)',
          }}
          data-cursor="hover"
        >
          <span>SECURE SECRETS INDEX</span>
          <ArrowUpRight
            className={`w-5 h-5 sm:w-7 sm:h-7 transition-transform duration-300 ${
              isHovered ? 'translate-x-1.5 -translate-y-1.5' : ''
            }`}
          />
        </button>
      </div>
    </section>
  );
}
