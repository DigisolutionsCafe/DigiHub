import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../data/images';
import { useIsMobile } from '../hooks/useIsMobile';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const isMobile = useIsMobile();

  const heroSectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const ghostTextRef = useRef<HTMLDivElement>(null);
  const carouselWrapperRef = useRef<HTMLDivElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);

  // Preload all 4 images on mount
  useEffect(() => {
    IMAGES.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        navigate('prev');
      } else if (e.key === 'ArrowRight') {
        navigate('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnimating, activeIndex]);

  // Navigation controller with state lock
  const navigate = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    if (direction === 'next') {
      setActiveIndex((prev) => (prev + 1) % 4);
    } else {
      setActiveIndex((prev) => (prev + 3) % 4);
    }
    setTimeout(() => {
      setIsAnimating(false);
    }, 650);
  };

  // Derive roles based on activeIndex
  const getRole = (index: number) => {
    if (index === activeIndex) return 'center';
    if (index === (activeIndex + 3) % 4) return 'left';
    if (index === (activeIndex + 1) % 4) return 'right';
    return 'back';
  };

  // Role based dimensions/transforms
  const getRoleStyle = (role: string) => {
    switch (role) {
      case 'center':
        return {
          transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
          filter: 'blur(0px)',
          opacity: 1,
          zIndex: 20,
          left: '50%',
          height: isMobile ? '60%' : '92%',
          bottom: isMobile ? '22%' : '0',
        };
      case 'left':
        return {
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.85,
          zIndex: 10,
          left: isMobile ? '20%' : '30%',
          height: isMobile ? '16%' : '28%',
          bottom: isMobile ? '32%' : '12%',
        };
      case 'right':
        return {
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(2px)',
          opacity: 0.85,
          zIndex: 10,
          left: isMobile ? '80%' : '70%',
          height: isMobile ? '16%' : '28%',
          bottom: isMobile ? '32%' : '12%',
        };
      case 'back':
      default:
        return {
          transform: 'translateX(-50%) scale(1)',
          filter: 'blur(4px)',
          opacity: 1,
          zIndex: 5,
          left: '50%',
          height: isMobile ? '13%' : '22%',
          bottom: isMobile ? '32%' : '12%',
        };
    }
  };

  // GSAP animations for entrance and scroll scaling
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Entrance animation timeline
      const tl = gsap.timeline();
      tl.fromTo(
        ghostTextRef.current,
        { scale: 0.82, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }
      );

      tl.fromTo(
        '.toonhub-carousel-card',
        { yPercent: 40, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: 'power4.out' },
        '-=0.8'
      );

      tl.fromTo(
        [bottomLeftRef.current, '#toonhub-discover-link', '#toonhub-brand-label'],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out' },
        '-=0.6'
      );

      // 2. Scroll-out transition to Next Section (Diving through effect)
      // Only pin and scrub on desktop devices (above 640px) to prevent disorienting mobile experiences
      if (!isMobile) {
        ScrollTrigger.create({
          trigger: heroSectionRef.current,
          start: 'top top',
          end: '+=80%',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            
            // Scale up & fade out the giant ghost text
            gsap.set(ghostTextRef.current, {
              scale: 1 + progress * 0.5,
              opacity: 1 - progress * 1.2,
            });

            // Scale down & blur out carousel cards
            gsap.set(carouselWrapperRef.current, {
              scale: 1 - progress * 0.12,
              opacity: 1 - progress * 1.5,
              filter: `blur(${progress * 8}px)`,
            });

            // Fade out the controls
            gsap.set(bottomLeftRef.current, {
              opacity: 1 - progress * 1.8,
              y: -progress * 30,
            });
            gsap.set('#toonhub-discover-link', {
              opacity: 1 - progress * 1.8,
              y: -progress * 30,
            });
          },
        });
      }
    }, heroSectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={heroSectionRef}
      id="hero"
      className="relative w-full min-h-screen overflow-hidden select-none"
      style={{
        backgroundColor: IMAGES[activeIndex].bg,
        transition: 'background-color 650ms cubic-bezier(0.4, 0, 0.2, 1)',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <div
        ref={viewportRef}
        id="toonhub-viewport-container"
        className="relative w-full h-screen overflow-hidden"
      >
        {/* Giant ghost text "3D SHAPE" */}
        <div
          ref={ghostTextRef}
          id="toonhub-giant-ghost-text"
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none font-anton uppercase text-white"
          style={{
            zIndex: 2,
            top: '18%',
            fontSize: 'clamp(90px, 28vw, 380px)',
            fontWeight: 900,
            opacity: 1,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          3D SHAPE
        </div>

        {/* Top-left brand label "DIGIHUB" */}
        <div
          id="toonhub-brand-label"
          className="absolute top-24 left-4 sm:left-8 flex items-center select-none"
          style={{ zIndex: 60 }}
        >
          <span className="text-xs font-semibold uppercase text-white tracking-[0.18em] opacity-90">
            DIGIHUB
          </span>
        </div>

        {/* Carousel figurines */}
        <div
          ref={carouselWrapperRef}
          id="toonhub-carousel-wrapper"
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 3 }}
        >
          {IMAGES.map((imgItem, index) => {
            const role = getRole(index);
            const roleStyle = getRoleStyle(role);

            return (
              <div
                key={index}
                id={`toonhub-carousel-item-${index}`}
                className="toonhub-carousel-card absolute pointer-events-auto select-none"
                style={{
                  aspectRatio: '0.6 / 1',
                  transition:
                    'transform 650ms cubic-bezier(0.4, 0, 0.2, 1), filter 650ms cubic-bezier(0.4, 0, 0.2, 1), opacity 650ms cubic-bezier(0.4, 0, 0.2, 1), left 650ms cubic-bezier(0.4, 0, 0.2, 1), bottom 650ms cubic-bezier(0.4, 0, 0.2, 1), height 650ms cubic-bezier(0.4, 0, 0.2, 1)',
                  willChange: 'transform, filter, opacity',
                  ...roleStyle,
                }}
              >
                {/* Visual pedestal ellipse base for depth */}
                <div
                  className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full blur-md"
                  style={{
                    width: '80%',
                    height: '14px',
                    backgroundColor: imgItem.panel,
                    opacity: role === 'center' ? 0.8 : role === 'back' ? 0.2 : 0.4,
                    transition: 'all 650ms cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: `0 8px 30px ${imgItem.panel}`,
                    zIndex: -1,
                  }}
                />

                {/* Figurine image */}
                <img
                  src={imgItem.src}
                  alt={`DIGIHUB Collectible Figurine ${index + 1}`}
                  className="w-full h-full object-contain object-bottom select-none pointer-events-none"
                  draggable={false}
                  referrerPolicy="no-referrer"
                />
              </div>
            );
          })}
        </div>

        {/* Bottom-left text + nav buttons */}
        <div
          ref={bottomLeftRef}
          id="toonhub-bottom-left-controls"
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24 flex flex-col items-start text-white"
          style={{ zIndex: 60, maxWidth: '320px' }}
        >
          <div className="flex items-center gap-3 sm:gap-4 pointer-events-auto">
            <button
              id="toonhub-btn-prev"
              onClick={() => navigate('prev')}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-white/60 hover:border-white flex items-center justify-center text-white cursor-pointer select-none transition-all duration-150 hover:scale-108 hover:bg-white/12 active:scale-95 focus:outline-none"
              aria-label="Previous figurine"
              data-cursor="hover"
            >
              <ArrowLeft size={26} strokeWidth={2.25} />
            </button>
            <button
              id="toonhub-btn-next"
              onClick={() => navigate('next')}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-white/60 hover:border-white flex items-center justify-center text-white cursor-pointer select-none transition-all duration-150 hover:scale-108 hover:bg-white/12 active:scale-95 focus:outline-none"
              aria-label="Next figurine"
              data-cursor="hover"
            >
              <ArrowRight size={26} strokeWidth={2.25} />
            </button>
          </div>
        </div>

        {/* Bottom-right link "DISCOVER DIGIHUB" */}
        <a
          id="toonhub-discover-link"
          href="#showcase"
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center gap-2 sm:gap-4 font-anton text-white opacity-95 hover:opacity-100 transition-opacity duration-200 uppercase no-underline select-none pointer-events-auto"
          style={{
            zIndex: 60,
            fontSize: 'clamp(20px, 4vw, 56px)',
            fontWeight: 400,
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
          data-cursor="hover"
        >
          <span>DISCOVER DIGIHUB</span>
          <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8 shrink-0" strokeWidth={2.25} />
        </a>
      </div>
    </section>
  );
}
