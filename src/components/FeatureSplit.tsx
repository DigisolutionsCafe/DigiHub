import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURE_ROWS } from '../data/content';
import { useIsMobile } from '../hooks/useIsMobile';

gsap.registerPlugin(ScrollTrigger);

export default function FeatureSplit() {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.feature-row-block');

      rows.forEach((row: any) => {
        const imgContainer = row.querySelector('.feature-img-container');
        const img = row.querySelector('.feature-inner-img');
        const textContent = row.querySelector('.feature-text-block');

        // Create a unified scroll timeline for each feature row
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: isMobile ? 'top 85%' : 'top 75%',
            toggleActions: 'play none none reverse',
          },
        });

        // 1. Image clip path reveal & scaling down
        if (imgContainer && img) {
          tl.fromTo(
            imgContainer,
            { clipPath: 'inset(0% 100% 0% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut' }
          );

          tl.fromTo(
            img,
            { scale: 1.2 },
            { scale: 1, duration: 1.4, ease: 'power3.out' },
            '<0.2'
          );
        }

        // 2. Text elements fade in and slide up
        if (textContent) {
          tl.fromTo(
            textContent.children,
            { y: 35, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' },
            '-=0.8'
          );
        }

        // 3. Subtle drifting parallax effect for images on desktop
        if (!isMobile && img) {
          gsap.to(img, {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={containerRef}
      id="features"
      className="relative w-full bg-[#0D0D0F] py-24 sm:py-36 px-4 sm:px-8 overflow-hidden z-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-32 sm:gap-48">
        {/* Section Heading Info */}
        <div className="text-center select-none max-w-xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#6BBF7A] uppercase">
            // MASTER CRAFT & QUALITY
          </span>
          <h2 className="font-anton text-4xl sm:text-6xl text-white mt-3 uppercase tracking-tight leading-[0.95]">
            UNCOMPROMISING 3D FIDELITY
          </h2>
          <p className="text-sm text-neutral-400 mt-4 leading-relaxed font-sans">
            Every figurine is built by award-winning sculptors, optimizing mesh performance while retaining extreme cinematic aesthetics.
          </p>
        </div>

        {/* Feature List Rows */}
        <div className="flex flex-col gap-28 sm:gap-40">
          {FEATURE_ROWS.map((row, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={row.title}
                className="feature-row-block flex flex-col lg:flex-row items-center gap-12 lg:gap-24"
              >
                {/* 1. Image Block Container */}
                <div
                  className={`relative w-full lg:w-1/2 aspect-[4/3] rounded-3xl overflow-hidden border border-white/5 feature-img-container shadow-2xl flex items-center justify-center p-8 sm:p-12 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                  style={{ 
                    willChange: 'clip-path',
                    background: `radial-gradient(circle at center, ${idx === 0 ? '#F4845F' : idx === 1 ? '#6BBF7A' : '#E882B4'}20 0%, ${idx === 0 ? '#F4845F' : idx === 1 ? '#6BBF7A' : '#E882B4'}05 100%)`
                  }}
                >
                  <img
                    src={row.img}
                    alt={row.title}
                    className="feature-inner-img w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
                    style={{ willChange: 'transform' }}
                  />
                  {/* Glass shimmer sheet vignette */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0D0D0F]/30 to-transparent pointer-events-none" />
                </div>

                {/* 2. Text Content Block */}
                <div
                  className={`w-full lg:w-1/2 flex flex-col items-start feature-text-block ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <span className="text-xs font-mono font-bold text-[#6BBF7A] uppercase tracking-widest">
                    {row.subtitle}
                  </span>
                  <h3 className="font-anton text-3xl sm:text-5xl text-white mt-2 leading-tight uppercase tracking-tight">
                    {row.title}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-400 mt-4 sm:mt-6 leading-relaxed font-sans">
                    {row.description}
                  </p>

                  {/* Micro Stat Item inside Feature Row */}
                  <div className="mt-8 pt-6 border-t border-white/5 w-full flex items-center gap-6 select-none">
                    <span className="font-anton text-4xl text-white tracking-wide">
                      {row.statNumber}
                    </span>
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">
                      {row.statLabel}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
