import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOWCASE_CARDS } from '../data/content';
import { useIsMobile } from '../hooks/useIsMobile';

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseGallery() {
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // Skip scroll-pinning on mobile as requested in guidelines to prevent layout glitches and improve readability
    if (isMobile) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.showcase-card-item');
      if (cards.length === 0) return;

      // Animate the main track horizontally
      gsap.to(trackRef.current, {
        x: () => {
          const trackWidth = trackRef.current?.offsetWidth || 0;
          const windowWidth = window.innerWidth;
          return -(trackWidth - windowWidth);
        },
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${trackRef.current?.offsetWidth || 1000}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Fill progress bar based on horizontal scrolling progress
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }

            // Apply 3D perspective skew/rotation to individual cards based on scroll velocity/progress
            cards.forEach((card: any) => {
              const rect = card.getBoundingClientRect();
              const cardCenter = rect.left + rect.width / 2;
              const viewportCenter = window.innerWidth / 2;
              const distanceFromCenter = cardCenter - viewportCenter;
              
              // Map distance to a subtle 3D rotateY and scale
              const maxRotation = 10; // degrees
              const rotation = (distanceFromCenter / window.innerWidth) * maxRotation;
              const normalizedDist = Math.abs(distanceFromCenter) / viewportCenter;
              const scale = gsap.utils.clamp(0.9, 1.05, 1.05 - normalizedDist * 0.1);
              const shadowOpacity = gsap.utils.clamp(0.1, 0.4, 0.4 - normalizedDist * 0.3);

              gsap.set(card, {
                transformPerspective: 1000,
                rotateY: rotation,
                scale: scale,
                boxShadow: `0 ${20 + normalizedDist * 10}px ${40 + normalizedDist * 20}px rgba(0,0,0,${shadowOpacity})`,
              });
            });
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  if (isMobile) {
    // Clean mobile layout: vertically stacked card gallery with beautiful fade-in animations
    return (
      <section id="showcase" className="bg-[#0D0D0F] py-20 px-4 flex flex-col gap-12 z-20 relative">
        <div className="mb-8">
          <span className="text-xs font-mono font-bold tracking-widest text-[#F4845F] uppercase">
            // SELECTED PROJECTS
          </span>
          <h2 className="font-anton text-4xl text-white mt-2 uppercase tracking-tight">
            THE DIGITAL PORTFOLIO
          </h2>
          <p className="text-sm text-neutral-400 mt-2 max-w-sm">
            Scroll through our signature series of figurines, character collections, and interactive 3D structures.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {SHOWCASE_CARDS.map((card) => (
            <div
              key={card.id}
              className="bg-[#17181B] border border-white/5 rounded-2xl overflow-hidden flex flex-col shadow-xl"
            >
              <div 
                className="relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center p-6"
                style={{
                  background: `radial-gradient(circle at center, ${card.color}25 0%, ${card.color}05 100%)`
                }}
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)]"
                />
                <div 
                  className="absolute top-4 left-4 text-[10px] text-white font-mono px-3 py-1 rounded-full uppercase tracking-widest border backdrop-blur-md"
                  style={{
                    backgroundColor: `${card.color}20`,
                    borderColor: `${card.color}40`
                  }}
                >
                  {card.category}
                </div>
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="text-xs font-mono text-neutral-500 font-bold">{card.id} / 04</span>
                <h3 className="font-anton text-2xl text-white uppercase">{card.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{card.description}</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: card.color }} />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                    Active Colorway
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Premium desktop layout: scroll-pinned horizontal slider with 3D depth transformations
  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="relative w-full h-screen bg-[#0D0D0F] overflow-hidden flex items-center z-25"
    >
      {/* Background Section Ambient Glow */}
      <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-[#F4845F]/5 rounded-full blur-[140px] pointer-events-none select-none" />
      <div className="absolute -bottom-40 right-1/4 w-[600px] h-[600px] bg-[#6EB5FF]/5 rounded-full blur-[160px] pointer-events-none select-none" />

      {/* Persistent Left Header Label */}
      <div className="absolute top-24 left-12 z-30 select-none">
        <span className="text-xs font-mono font-bold tracking-widest text-[#F4845F] uppercase">
          // SELECTED GALLERY
        </span>
        <h2 className="font-anton text-5xl text-white uppercase mt-1 tracking-tight">
          3D COLLECTIBLES
        </h2>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={trackRef}
        className="flex items-center gap-12 px-24 sm:px-48 h-full"
        style={{ willChange: 'transform' }}
      >
        {SHOWCASE_CARDS.map((card) => (
          <div
            key={card.id}
            className="showcase-card-item shrink-0 w-[420px] aspect-[0.75/1] bg-[#17181B] border border-white/5 rounded-3xl overflow-hidden flex flex-col select-none relative group cursor-grab active:cursor-grabbing"
            style={{
              willChange: 'transform, rotateY, scale, box-shadow',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Card Graphic/Render */}
            <div 
              className="relative w-full h-[65%] overflow-hidden flex items-center justify-center p-8 transition-all duration-300"
              style={{
                background: `radial-gradient(circle at center, ${card.color}25 0%, ${card.color}05 100%)`,
                borderBottom: `1px solid ${card.color}15`
              }}
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-[95%] object-contain transition-transform duration-700 ease-out group-hover:scale-108 drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17181B]/40 to-transparent pointer-events-none" />
              <span 
                className="absolute top-6 left-6 text-[10px] font-mono text-white px-3 py-1.5 rounded-full border tracking-widest uppercase backdrop-blur-md"
                style={{
                  backgroundColor: `${card.color}20`,
                  borderColor: `${card.color}40`
                }}
              >
                {card.category}
              </span>
            </div>

            {/* Card Content Description */}
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-mono text-neutral-500 font-bold">{card.id} // 04</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: card.color }} />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Live Asset</span>
                  </div>
                </div>
                <h3 className="font-anton text-3xl text-white tracking-wide uppercase">
                  {card.title}
                </h3>
                <p className="text-xs text-neutral-400 mt-3 leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Action/Interact Detail */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <span className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase">
                  EXPLORE INTERACTIVE SCENE
                </span>
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Horizontal Scroll Progress Bar Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-72 h-[2px] bg-white/10 rounded-full overflow-hidden select-none z-30">
        <div
          ref={progressBarRef}
          className="h-full bg-white origin-left transform scale-x-0"
          style={{ willChange: 'transform' }}
        />
      </div>
    </section>
  );
}
