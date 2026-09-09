import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function BootLoader({ onComplete }: { onComplete: () => void }) {
  const [isFirstBoot, setIsFirstBoot] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasBooted = sessionStorage.getItem('system_booted');
    if (hasBooted) {
      setIsFirstBoot(false);
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem('system_booted', 'true');
        onComplete();
      }
    });

    // Terminal diagnostic sequence
    const diagnostics = [
      "INITIALIZING NEURAL HANDSHAKE...",
      "VERIFYING ENTERPRISE ENVIRONMENT...",
      "LOADING AI AGENT MODULES...",
      "SYSTEM CHECKS: OK",
      "BYPASSING SECURITY PROTOCOLS..."
    ];

    tl.set(textRef.current, { opacity: 1 });

    diagnostics.forEach((text, i) => {
      tl.to(textRef.current, {
        duration: 0.1,
        onStart: () => { if (textRef.current) textRef.current.innerText = text; },
      }, `+=${0.4}`);
    });

    // Glitch wipe & iris expansion
    tl.to(textRef.current, { duration: 0.2, opacity: 0, delay: 0.5 })
      .to(containerRef.current, {
        scaleY: 0.01,
        transformOrigin: "center",
        duration: 0.4,
        ease: "power4.inOut"
      })
      .to(containerRef.current, {
        scaleX: 0,
        duration: 0.4,
        ease: "power4.inOut"
      });

  }, [onComplete]);

  if (!isFirstBoot) return null;

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black text-gray-400 font-mono text-sm tracking-widest"
    >
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 border border-gray-600 mb-4 animate-spin-slow"></div>
        <div ref={textRef} className="opacity-0 uppercase"></div>
      </div>
    </div>
  );
}