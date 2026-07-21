import { useState, useEffect, useRef } from 'react';
import { Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';
import { THEME } from '../data/images';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play quotes when not hovered
  useEffect(() => {
    if (isHovered) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    } else {
      autoPlayTimerRef.current = setInterval(() => {
        handleNext();
      }, 5000);
    }

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isHovered, activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full bg-[#17181B] py-24 sm:py-36 px-4 sm:px-8 overflow-hidden z-20"
    >
      {/* Decorative Blur Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E882B4]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col items-center select-none relative">
        <Quote className="w-12 h-12 sm:w-16 sm:h-16 text-[#E882B4] mb-8 animate-pulse" />

        {/* Outer review content panel with custom gradient tint */}
        <div
          className="w-full bg-[#0D0D0F] border border-white/5 rounded-3xl p-8 sm:p-12 shadow-2xl relative transition-all duration-500 overflow-hidden"
          style={{
            boxShadow: `0 20px 50px -20px ${THEME[TESTIMONIALS[activeIndex].accentIndex].bg}25`,
          }}
        >
          {/* Subtle colored accent glow top-border */}
          <div
            className="absolute top-0 left-0 w-full h-[3px] transition-colors duration-500"
            style={{
              backgroundColor: THEME[TESTIMONIALS[activeIndex].accentIndex].bg,
            }}
          />

          {/* Testimonial Active Quote Area */}
          <div className="min-h-[160px] sm:min-h-[120px] flex items-center justify-center">
            <p className="text-base sm:text-2xl text-white font-sans font-medium text-center leading-relaxed tracking-wide italic">
              "{TESTIMONIALS[activeIndex].quote}"
            </p>
          </div>

          {/* Author Meta Details Row */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/5 pt-8">
            <div className="flex items-center gap-4">
              <img
                src={TESTIMONIALS[activeIndex].avatar}
                alt={TESTIMONIALS[activeIndex].author}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 transition-all duration-500"
                style={{
                  borderColor: THEME[TESTIMONIALS[activeIndex].accentIndex].bg,
                }}
              />
              <div className="text-left">
                <h4 className="font-sans font-bold text-white text-base sm:text-lg leading-snug">
                  {TESTIMONIALS[activeIndex].author}
                </h4>
                <p className="text-xs text-neutral-400 font-mono tracking-widest mt-0.5">
                  {TESTIMONIALS[activeIndex].role} &mdash;{' '}
                  <span
                    className="font-bold transition-colors duration-500"
                    style={{
                      color: THEME[TESTIMONIALS[activeIndex].accentIndex].bg,
                    }}
                  >
                    {TESTIMONIALS[activeIndex].company}
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Dot Controls */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className="w-2.5 h-2.5 rounded-full cursor-pointer focus:outline-none transition-all duration-300"
                  style={{
                    backgroundColor:
                      idx === activeIndex
                        ? THEME[TESTIMONIALS[activeIndex].accentIndex].bg
                        : 'rgba(255, 255, 255, 0.15)',
                    transform: idx === activeIndex ? 'scale(1.2)' : 'scale(1)',
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Arrow Buttons */}
        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-white cursor-pointer select-none transition-all duration-150 hover:scale-108 hover:bg-white/5"
            aria-label="Previous quote"
            data-cursor="hover"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-white cursor-pointer select-none transition-all duration-150 hover:scale-108 hover:bg-white/5"
            aria-label="Next quote"
            data-cursor="hover"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
