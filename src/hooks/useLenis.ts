import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useLenis() {
  useEffect(() => {
    // Only enable smooth scrolling on desktop/touchless viewports to prevent interference on mobile
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    // Handle high frequency tick synchronization
    const handleRaf = (time: number) => {
      lenis.raf(time);
    };

    gsap.ticker.add(handleRaf);
    gsap.ticker.lagSmoothing(0);

    // Update ScrollTrigger on scroll
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(handleRaf);
    };
  }, []);
}
