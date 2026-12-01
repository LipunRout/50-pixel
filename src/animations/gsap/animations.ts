// GSAP Animation Utilities
// Reusable GSAP animations and ScrollTrigger configurations

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const gsapEases = {
  expo: 'expo.out',
  circ: 'circ.out',
  quart: 'quart.out',
  power2: 'power2.out',
  power3: 'power3.out',
  power4: 'power4.out',
  elastic: 'elastic.out(1, 0.5)',
  bounce: 'bounce.out',
  standard: [0.25, 0.46, 0.45, 0.94],
};

export function createScrollReveal(
  elements: string | Element | Element[],
  options: {
    y?: number;
    opacity?: number;
    duration?: number;
    ease?: string;
    stagger?: number;
    start?: string;
    end?: string;
    scrub?: boolean | number;
    once?: boolean;
  } = {}
) {
  const {
    y = 60,
    opacity = 0,
    duration = 1,
    ease = 'expo.out',
    stagger = 0.1,
    start = 'top 85%',
    end = 'bottom 20%',
    scrub = false,
    once = true,
  } = options;

  return gsap.fromTo(
    elements,
    { y, opacity, force3D: true },
    {
      y: 0,
      opacity: 1,
      duration,
      ease,
      stagger,
      scrollTrigger: {
        trigger: elements,
        start,
        end,
        scrub,
        once,
        markers: false,
      },
    }
  );
}

export function createTextReveal(
  elements: string | Element | Element[],
  options: {
    y?: string;
    duration?: number;
    ease?: string;
    stagger?: number;
    start?: string;
    once?: boolean;
  } = {}
) {
  const {
    y = '1.2em',
    duration = 1,
    ease = 'expo.out',
    stagger = 0.05,
    start = 'top 85%',
    once = true,
  } = options;

  return gsap.fromTo(
    elements,
    { y, opacity: 0, force3D: true },
    {
      y: 0,
      opacity: 1,
      duration,
      ease,
      stagger,
      scrollTrigger: {
        trigger: elements,
        start,
        once,
        markers: false,
      },
    }
  );
}

export function createClipReveal(
  elements: string | Element | Element[],
  options: {
    direction?: 'left' | 'right' | 'top' | 'bottom';
    duration?: number;
    ease?: string;
    stagger?: number;
    start?: string;
    once?: boolean;
  } = {}
) {
  const {
    direction = 'right',
    duration = 1.2,
    ease = 'expo.out',
    stagger = 0.1,
    start = 'top 85%',
    once = true,
  } = options;

  const clipPaths = {
    left: 'inset(0 100% 0 0)',
    right: 'inset(0 0% 0 100%)',
    top: 'inset(100% 0 0 0)',
    bottom: 'inset(0 0 100% 0)',
  };

  const endClipPaths = {
    left: 'inset(0 0% 0 0)',
    right: 'inset(0 0% 0 0)',
    top: 'inset(0 0 0 0)',
    bottom: 'inset(0 0 0 0)',
  };

  return gsap.fromTo(
    elements,
    { clipPath: clipPaths[direction], force3D: true },
    {
      clipPath: endClipPaths[direction],
      duration,
      ease,
      stagger,
      scrollTrigger: {
        trigger: elements,
        start,
        once,
        markers: false,
      },
    }
  );
}

export function createImageReveal(
  elements: string | Element | Element[],
  options: {
    scale?: number;
    duration?: number;
    ease?: string;
    stagger?: number;
    start?: string;
    once?: boolean;
  } = {}
) {
  const {
    scale = 1.15,
    duration = 1.5,
    ease = 'expo.out',
    stagger = 0.1,
    start = 'top 85%',
    once = true,
  } = options;

  return gsap.fromTo(
    elements,
    { scale, opacity: 0, force3D: true },
    {
      scale: 1,
      opacity: 1,
      duration,
      ease,
      stagger,
      scrollTrigger: {
        trigger: elements,
        start,
        once,
        markers: false,
      },
    }
  );
}

export function createParallax(
  element: string | Element,
  options: {
    yPercent?: number;
    start?: string;
    end?: string;
    scrub?: boolean | number;
  } = {}
) {
  const { yPercent = 30, start = 'top bottom', end = 'bottom top', scrub = 1 } = options;

  return gsap.to(element, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start,
      end,
      scrub,
      markers: false,
    },
  });
}

export function createHorizontalScroll(
  container: string | Element,
  items: string | Element[],
  options: {
    start?: string;
    end?: string;
    scrub?: boolean | number;
    snap?: number;
  } = {}
) {
  const { start = 'top top', end = 'bottom bottom', scrub = 1, snap = 1 / (items.length - 1) } = options;

  return gsap.to(items, {
    xPercent: -100 * (items.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      start,
      end,
      scrub,
      snap,
      pin: true,
      anticipatePin: 1,
      markers: false,
    },
  });
}

export function createPinAnimation(
  element: string | Element,
  options: {
    start?: string;
    end?: string;
    pinSpacing?: boolean;
    animation?: gsap.TweenVars;
  } = {}
) {
  const { start = 'top top', end = 'bottom top', pinSpacing = true, animation } = options;

  const ctx = gsap.context(() => {
    if (animation) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start,
          end,
          pin: true,
          pinSpacing,
          scrub: 1,
          markers: false,
        },
      });
      tl.to(element, animation);
      return tl;
    }
  });

  return ctx;
}

export function createCounter(
  element: string,
  endValue: number,
  options: {
    duration?: number;
    ease?: string;
    start?: string;
    once?: boolean;
    decimals?: number;
    suffix?: string;
  } = {}
) {
  const { duration = 2, ease = 'expo.out', start = 'top 85%', once = true, decimals = 0, suffix = '' } = options;

  const obj = { value: 0 };

  return gsap.to(obj, {
    value: endValue,
    duration,
    ease,
    scrollTrigger: {
      trigger: element,
      start,
      once,
      markers: false,
      onUpdate: (self) => {
        const el = document.querySelector(element);
        if (el) {
          el.textContent = obj.value.toFixed(decimals) + suffix;
        }
      },
    },
  });
}

export function createTimeline(animations: { target: string | Element; vars: gsap.TweenVars }[], options: { defaults?: gsap.TweenVars } = {}) {
  const { defaults = { ease: 'expo.out', duration: 1 } } = options;

  const tl = gsap.timeline({ defaults });
  animations.forEach((anim) => {
    tl.to(anim.target, anim.vars);
  });
  return tl;
}

export function createMagneticEffect(
  element: string | Element,
  options: {
    strength?: number;
    radius?: number;
    ease?: string;
  } = {}
) {
  const { strength = 0.3, radius = 100, ease = 'power3.out' } = options;

  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return () => {};

  const handleMouseMove = (e: Event) => {
    const mouseEvent = e as MouseEvent;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (mouseEvent.clientX - centerX) * strength;
    const deltaY = (mouseEvent.clientY - centerY) * strength;
    const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);

    if (distance <= radius) {
      gsap.to(el, {
        x: deltaX,
        y: deltaY,
        duration: 0.4,
        ease,
        overwrite: true,
      });
    }
  };

  const handleMouseLeave = () => {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
      overwrite: true,
    });
  };

  el.addEventListener('mousemove', handleMouseMove);
  el.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    el.removeEventListener('mousemove', handleMouseMove);
    el.removeEventListener('mouseleave', handleMouseLeave);
  };
}

export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}

export function matchMediaGSAP(
  queries: Record<string, (context: gsap.Context) => void>
) {
  return gsap.matchMedia(queries);
}