import { gsap, ScrollTrigger, prefersReducedMotion } from './gsapConfig';

/**
 * Reveal text or heading blocks cleanly on scroll with GSAP context safety.
 */
export function animateRevealUp(targets, triggerEl, options = {}) {
  if (prefersReducedMotion() || !targets) return null;

  const {
    y = 32,
    duration = 0.85,
    stagger = 0.1,
    delay = 0,
    start = 'top 86%',
  } = options;

  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    stagger,
    delay,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: triggerEl
      ? {
          trigger: triggerEl,
          start,
          once: true,
        }
      : undefined,
  });
}

/**
 * Image clipping reveal (curtain wipe) on scroll.
 */
export function animateClipReveal(target, triggerEl, options = {}) {
  if (prefersReducedMotion() || !target) return null;

  const { duration = 1.05, delay = 0, start = 'top 85%' } = options;

  return gsap.fromTo(
    target,
    { clipPath: 'inset(0 0 100% 0)', opacity: 0.4 },
    {
      clipPath: 'inset(0 0 0% 0)',
      opacity: 1,
      duration,
      delay,
      ease: 'power3.inOut',
      clearProps: 'clipPath,opacity',
      scrollTrigger: triggerEl
        ? {
            trigger: triggerEl,
            start,
            once: true,
          }
        : undefined,
    }
  );
}

/**
 * Subtle vertical parallax effect on an image element.
 */
export function animateParallax(target, triggerEl, yPercent = 12) {
  if (prefersReducedMotion() || !target || !triggerEl) return null;

  return gsap.fromTo(
    target,
    { yPercent: -yPercent / 2 },
    {
      yPercent: yPercent / 2,
      ease: 'none',
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    }
  );
}

/**
 * Animated counter for verified numeric statistics (e.g., seat intakes, established year, collections).
 */
export function animateCounter(el, targetValue, suffix = '') {
  if (!el) return null;
  if (prefersReducedMotion()) {
    el.textContent = `${targetValue}${suffix}`;
    return null;
  }

  const counter = { val: 0 };
  return gsap.to(counter, {
    val: targetValue,
    duration: 1.4,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 90%',
      once: true,
    },
    onUpdate: () => {
      el.textContent = `${Math.round(counter.val)}${suffix}`;
    },
  });
}

export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}
