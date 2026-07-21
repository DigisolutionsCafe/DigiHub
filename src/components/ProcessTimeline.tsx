import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_STEPS } from '../data/content';
import { useIsMobile } from '../hooks/useIsMobile';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessTimeline() {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Scroll-scrub the central timeline bar fill
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-steps-wrapper',
              start: 'top 30%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }

      // 2. Animate step circles lighting up & details sliding in
      const steps = gsap.utils.toArray('.timeline-step-row');
      steps.forEach((step: any) => {
        const badge = step.querySelector('.step-badge-node');
        const contentBox = step.querySelector('.step-content-box');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: step,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        });

        if (badge) {
          tl.fromTo(
            badge,
            { scale: 0.8, backgroundColor: '#17181B', borderColor: 'rgba(255, 255, 255, 0.1)' },
            { scale: 1.15, backgroundColor: '#6EB5FF', borderColor: '#ffffff', duration: 0.4, ease: 'back.out(2)' }
          ).to(badge, { scale: 1, duration: 0.2 });
        }

        if (contentBox) {
          tl.fromTo(
            contentBox,
            { x: isMobile ? 30 : (step.classList.contains('lg:flex-row-reverse') ? -40 : 40), opacity: 0 },
            { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
            '<0.1'
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative w-full bg-[#0D0D0F] py-24 sm:py-36 px-4 sm:px-8 overflow-hidden z-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-24 select-none max-w-xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#6EB5FF] uppercase">
            // THE STRUCTURAL PIPELINE
          </span>
          <h2 className="font-anton text-4xl sm:text-6xl text-white mt-3 uppercase tracking-tight leading-none">
            OUR 3D WORKFLOW
          </h2>
          <p className="text-sm text-neutral-400 mt-4 leading-relaxed">
            How we translate visionary designs into highly-optimized structural models built for immersive physical or virtual futures.
          </p>
        </div>

        {/* Centralized Timeline Steps Container */}
        <div className="timeline-steps-wrapper relative flex flex-col items-center gap-16 sm:gap-24">
          {/* Central Vertical Timeline Line */}
          <div
            className={`absolute h-full bg-white/10 rounded-full select-none pointer-events-none ${
              isMobile ? 'left-6 w-[2px]' : 'left-1/2 -translate-x-1/2 w-[2px]'
            }`}
          >
            {/* Scroll-scrub filled foreground indicator */}
            <div
              ref={lineRef}
              className="w-full h-full bg-[#6EB5FF] origin-top scale-y-0 rounded-full"
              style={{ willChange: 'transform' }}
            />
          </div>

          {/* Timeline Steps mapped */}
          {TIMELINE_STEPS.map((step, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={step.number}
                className={`timeline-step-row flex w-full relative ${
                  isMobile
                    ? 'flex-row pl-12 justify-start'
                    : `flex-row items-center ${isEven ? 'lg:flex-row-reverse' : ''}`
                }`}
              >
                {/* 1. Content Card */}
                <div className={`w-full ${isMobile ? 'w-full' : 'lg:w-[45%]'}`}>
                  <div className="step-content-box bg-[#17181B] border border-white/5 rounded-3xl p-6 sm:p-8 shadow-xl transition-all duration-300 hover:border-white/10 relative">
                    <span className="text-xs font-mono text-[#6EB5FF] font-bold tracking-widest block mb-1">
                      STEP {step.number}
                    </span>
                    <h3 className="font-anton text-2xl sm:text-3xl text-white uppercase tracking-wide">
                      {step.title}
                    </h3>
                    <p className="text-sm text-neutral-400 mt-3 sm:mt-4 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Step micro list details */}
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {step.details.map((detail, dIdx) => (
                        <li
                          key={dIdx}
                          className="bg-white/5 text-[10px] font-mono text-neutral-300 px-3 py-1 rounded-full border border-white/5 uppercase"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer block for desktop balance alignment */}
                {!isMobile && <div className="lg:w-[10%]" />}
                {!isMobile && <div className="lg:w-[45%]" />}

                {/* 2. Central badge node that "lights up" */}
                <div
                  className={`step-badge-node absolute flex items-center justify-center rounded-full border-2 select-none font-anton transition-colors duration-300 ${
                    isMobile
                      ? 'left-6 -translate-x-1/2 w-10 h-10 text-sm'
                      : 'left-1/2 -translate-x-1/2 w-14 h-14 text-lg'
                  }`}
                  style={{
                    backgroundColor: '#17181B',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    willChange: 'transform, background-color, border-color',
                    zIndex: 10,
                  }}
                >
                  {step.number}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
