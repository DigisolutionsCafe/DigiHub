import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATS } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export default function StatsCounter() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const statsItems = gsap.utils.toArray('.stat-entry-card');

      statsItems.forEach((item: any) => {
        const numElement = item.querySelector('.stat-number-value');
        const lineElement = item.querySelector('.stat-underline-bar');
        const targetValue = parseInt(numElement?.getAttribute('data-target') || '0', 10);

        if (!numElement) return;

        // Count-up value object
        const counterObj = { value: 0 };

        // 1. Create count up animation
        gsap.fromTo(
          counterObj,
          { value: 0 },
          {
            value: targetValue,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            onUpdate: () => {
              numElement.textContent = Math.round(counterObj.value).toString();
            },
          }
        );

        // 2. Animate underline line scale from center outwards
        if (lineElement) {
          gsap.fromTo(
            lineElement,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="stats"
      className="relative w-full bg-[#17181B] border-y border-white/5 py-20 sm:py-32 px-4 sm:px-8 overflow-hidden z-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Hidden detail decoration lines */}
        <div className="absolute inset-0 flex items-center justify-around pointer-events-none opacity-5">
          <div className="w-[1px] h-full bg-white" />
          <div className="w-[1px] h-full bg-white" />
          <div className="w-[1px] h-full bg-white" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 relative">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="stat-entry-card flex flex-col items-center text-center select-none"
            >
              <div className="relative inline-block mb-3">
                <div className="flex items-baseline justify-center font-anton text-[46px] sm:text-[96px] text-white leading-none tracking-tight">
                  <span className="stat-number-value" data-target={stat.value}>
                    0
                  </span>
                  <span className="text-[#E882B4] text-xl sm:text-4xl ml-0.5">
                    {stat.suffix}
                  </span>
                </div>
                {/* Thin colored underline drawn dynamically on scroll */}
                <div
                  className="stat-underline-bar absolute bottom-0 left-0 w-full h-[2px] bg-[#E882B4] origin-center"
                  style={{ willChange: 'transform' }}
                />
              </div>

              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-neutral-500 uppercase mt-4">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
