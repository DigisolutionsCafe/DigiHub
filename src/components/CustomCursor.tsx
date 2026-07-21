import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Custom cursor only enabled on desktop/touchless devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Set initial offscreen position
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3' });

    const handleMouseMove = (e: MouseEvent) => {
      // Make cursor visible on move
      if (cursor.style.opacity !== '1') {
        cursor.style.opacity = '1';
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };

    // Hover states listeners
    const handleMouseEnterInteractive = () => {
      gsap.to(cursor, {
        scale: 2.8,
        backgroundColor: '#ffffff',
        mixBlendMode: 'difference',
        duration: 0.2,
      });
    };

    const handleMouseLeaveInteractive = () => {
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        mixBlendMode: 'normal',
        duration: 0.2,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Track standard links, buttons, and custom data-cursor components
    const updateInteractiveListeners = () => {
      const interactives = document.querySelectorAll('a, button, [role="button"], [data-cursor="hover"]');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', handleMouseEnterInteractive);
        el.addEventListener('mouseleave', handleMouseLeaveInteractive);
      });
    };

    // Run initially
    updateInteractiveListeners();

    // Create an observer to attach listeners to newly loaded or toggled DOM items
    const observer = new MutationObserver(() => {
      updateInteractiveListeners();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
      const interactives = document.querySelectorAll('a, button, [role="button"], [data-cursor="hover"]');
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnterInteractive);
        el.removeEventListener('mouseleave', handleMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      id="custom-cursor"
      className="fixed top-0 left-0 w-5 h-5 rounded-full border border-white/60 bg-white/30 pointer-events-none select-none opacity-0 transition-opacity duration-300 hidden md:block"
      style={{
        zIndex: 9999,
        transform: 'translate(-50%, -50%)',
      }}
    />
  );
}
