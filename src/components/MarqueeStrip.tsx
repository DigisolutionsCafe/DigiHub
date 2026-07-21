import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Sparkles, Milestone, Compass, Star } from 'lucide-react';

export default function MarqueeStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Use GSAP to animate translate X beautifully and smoothly
    tweenRef.current = gsap.to(track, {
      xPercent: -50,
      repeat: -1,
      ease: 'none',
      duration: 18,
    });

    return () => {
      if (tweenRef.current) tweenRef.current.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 0.15, duration: 0.6 });
    }
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.6 });
    }
  };

  const items = [
    { text: '3D SCULPTING', icon: Sparkles },
    { text: 'MOTION DESIGN', icon: Compass },
    { text: 'TACTILE SHADING', icon: Star },
    { text: 'DIGIHUB ORIGINAL', icon: Milestone },
    { text: 'GAME TOYS', icon: Sparkles },
    { text: 'PHYSICAL PRINTS', icon: Star },
  ];

  // Render items twice to allow perfect infinite looping
  const doubledItems = [...items, ...items, ...items, ...items];

  return (
    <div
      id="marquee-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-24 sm:h-28 bg-[#17181B] border-y border-white/5 flex items-center overflow-hidden z-20 cursor-pointer"
      data-cursor="hover"
    >
      <div
        ref={trackRef}
        className="flex whitespace-nowrap items-center gap-12 sm:gap-20 uppercase font-anton text-white text-3xl sm:text-5xl"
      >
        {doubledItems.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <div key={idx} className="flex items-center gap-6 sm:gap-8 select-none">
              <span>{item.text}</span>
              <IconComponent className="w-6 h-6 sm:w-10 sm:h-10 text-[#F4845F] animate-spin" style={{ animationDuration: '8s' }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
