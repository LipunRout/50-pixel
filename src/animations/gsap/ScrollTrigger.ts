// GSAP ScrollTrigger Configuration
// Centralized ScrollTrigger setup and helpers

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  
  ScrollTrigger.defaults({
    markers: false,
    // toggleActions: 'play none none reverse',
  });
  
  ScrollTrigger.config({
    limitCallbacks: true,
    ignoreMobileResize: true,
  });
}

export const scrollTriggerConfig = {
  // Viewport-based triggers
  viewport: {
    once: true,
    start: 'top 85%',
    end: 'bottom 15%',
  },
  
  // Scrub-based triggers (for parallax, pinned sections)
  scrub: {
    scrub: 1,
    start: 'top bottom',
    end: 'bottom top',
  },
  
  // Pin triggers
  pin: {
    pin: true,
    pinSpacing: true,
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
  },
  
  // Horizontal scroll
  horizontal: {
    horizontal: true,
    start: 'left left',
    end: 'right right',
    scrub: 1,
  },
};

export function createViewportTrigger(
  trigger: string | Element,
  onEnter: () => void,
  onLeave?: () => void,
  onEnterBack?: () => void,
  onLeaveBack?: () => void
) {
  return ScrollTrigger.create({
    trigger,
    start: 'top 85%',
    end: 'bottom 15%',
    once: true,
    onEnter: () => onEnter(),
    onLeave: onLeave ? () => onLeave() : undefined,
    onEnterBack: onEnterBack ? () => onEnterBack() : undefined,
    onLeaveBack: onLeaveBack ? () => onLeaveBack() : undefined,
  });
}

export function createScrubTrigger(
  trigger: string | Element,
  animation: gsap.TweenVars | gsap.TimelineVars,
  options: {
    start?: string;
    end?: string;
    scrub?: boolean | number;
    pin?: boolean;
  } = {}
) {
  const { start = 'top bottom', end = 'bottom top', scrub = 1, pin = false } = options;

  return gsap.to(trigger, {
    ...animation,
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub,
      pin,
      markers: false,
    },
  });
}

export function batchElements(
  elements: string | Element[],
  options: {
    interval?: number;
    batchMax?: number;
    onEnter?: (elements: Element[]) => void;
    onLeave?: (elements: Element[]) => void;
    onEnterBack?: (elements: Element[]) => void;
    onLeaveBack?: (elements: Element[]) => void;
  } = {}
) {
  const { interval = 0.1, batchMax = 100, onEnter, onLeave, onEnterBack, onLeaveBack } = options;

  return ScrollTrigger.batch(elements, {
    interval,
    batchMax,
    onEnter: onEnter ? (batch) => onEnter(batch) : undefined,
    onLeave: onLeave ? (batch) => onLeave(batch) : undefined,
    onEnterBack: onEnterBack ? (batch) => onEnterBack(batch) : undefined,
    onLeaveBack: onLeaveBack ? (batch) => onLeaveBack(batch) : undefined,
  });
}

export function getScrollDirection(): () => 'up' | 'down' {
  let lastScrollY = 0;
  return (): 'up' | 'down' => {
    const currentScrollY = window.scrollY;
    const direction = currentScrollY > lastScrollY ? 'down' : 'up';
    lastScrollY = currentScrollY;
    return direction;
  };
}

export function isInViewport(element: Element, threshold = 0): boolean {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) * (1 - threshold) &&
    rect.bottom >= 0
  );
}

export { ScrollTrigger };