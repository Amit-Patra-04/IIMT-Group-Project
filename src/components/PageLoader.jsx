import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

export default function PageLoader() {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return prefersReducedMotion() || sessionStorage.getItem('iimt_loaded') === '1';
  });

  const overlayRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (done) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem('iimt_loaded', '1');
          setDone(true);
        },
      });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 14, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out' }
      )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: 'power2.inOut' },
          '-=0.2'
        )
        .to(overlayRef.current, {
          yPercent: -100,
          duration: 0.55,
          ease: 'power3.inOut',
          delay: 0.12,
        });
    }, overlayRef);

    return () => ctx.revert();
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#101D35] text-[#F7F6F2]"
    >
      <div className="flex flex-col items-center text-center px-6">
        <div
          ref={logoRef}
          className="h-16 w-16 rounded-full bg-white p-2 flex items-center justify-center shadow-lg mb-4"
        >
          <img src="/images/logo.png" alt="IIMT Logo" className="h-full w-full object-contain" />
        </div>
        <div ref={textRef}>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A46A] font-medium mb-1">
            Established 2007 · Bhubaneswar
          </p>
          <h2 className="font-serif text-xl sm:text-2xl tracking-wide text-white">
            Interscience Institute of Management &amp; Technology
          </h2>
        </div>
        <div className="w-40 h-[1px] bg-white/15 mt-5 overflow-hidden">
          <div ref={lineRef} className="w-full h-full bg-[#C6A46A] origin-left" />
        </div>
      </div>
    </div>
  );
}
