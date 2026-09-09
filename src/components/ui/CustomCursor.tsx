'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Disable on touch devices cleanly
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    // 2. Use GSAP quickTo for hardware-accelerated, jank-free tracking
    // This bypasses React state entirely for maximum performance
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power2.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power2.out" });
    
    const dotX = gsap.quickTo(dot, "x", { duration: 0, ease: "none" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0, ease: "none" });

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    window.addEventListener('mousemove', onMouseMove);

    // 3. Hover state reactions for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .interactive');
    
    const onEnter = () => gsap.to(cursor, { scale: 1.5, borderColor: '#0ea5e9', duration: 0.2 }); // Cyan highlight on hover
    const onLeave = () => gsap.to(cursor, { scale: 1, borderColor: '#52525b', duration: 0.2 }); // Zinc return

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <>
      <div 
        ref={cursorRef} 
        // Boosted z-index to 9999 to guarantee it sits above the WebGL Canvas and HUD frames
        className="fixed top-0 left-0 w-8 h-8 border border-zinc-500 rounded-none pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 transition-colors"
      >
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-500 -translate-y-1/2 opacity-50"></div>
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-zinc-500 -translate-x-1/2 opacity-50"></div>
      </div>
      <div 
        ref={dotRef}
        className="fixed top-0 left-0 w-1 h-1 bg-white pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2"
      />
    </>
  );
}