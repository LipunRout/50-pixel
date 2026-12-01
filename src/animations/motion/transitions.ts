// Framer Motion Transitions
// Reusable transition configurations

export const easeOutExpo = [0.19, 1, 0.22, 1] as const;
export const easeOutCirc = [0.075, 0.82, 0.165, 1] as const;
export const easeOutQuart = [0.25, 1, 0.5, 1] as const;
export const easeStandard = [0.25, 0.46, 0.45, 0.94] as const;

export const transitionFast = { duration: 0.2, ease: easeStandard };
export const transitionBase = { duration: 0.3, ease: easeStandard };
export const transitionSlow = { duration: 0.5, ease: easeStandard };
export const transitionSlower = { duration: 0.8, ease: easeStandard };
export const transitionSlowest = { duration: 1.2, ease: easeStandard };

export const springGentle = { type: 'spring', damping: 20, stiffness: 180 };
export const springBouncy = { type: 'spring', damping: 15, stiffness: 200 };
export const springSnappy = { type: 'spring', damping: 25, stiffness: 300 };
export const springSmooth = { type: 'spring', damping: 30, stiffness: 250 };

export const staggerFast = { staggerChildren: 0.05, delayChildren: 0.1 };
export const staggerBase = { staggerChildren: 0.1, delayChildren: 0.15 };
export const staggerSlow = { staggerChildren: 0.15, delayChildren: 0.2 };
export const staggerSlower = { staggerChildren: 0.2, delayChildren: 0.3 };

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: easeStandard },
};

export const sectionTransition = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: easeStandard },
};

export const heroTextTransition = {
  initial: { opacity: 0, y: '1.5em' },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, ease: easeOutExpo },
};

export const heroImageTransition = {
  initial: { opacity: 0, scale: 1.05 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 1.5, ease: easeOutExpo, delay: 0.3 },
};

export const cardHover = {
  whileHover: {
    y: -8,
    transition: { duration: 0.3, ease: easeStandard },
  },
  whileTap: {
    scale: 0.98,
    transition: { duration: 0.1 },
  },
};

export const buttonHover = {
  whileHover: {
    scale: 1.02,
    y: -2,
    transition: { duration: 0.2, ease: easeStandard },
  },
  whileTap: {
    scale: 0.96,
    transition: { duration: 0.1 },
  },
};

export const linkHover = {
  whileHover: {
    color: '#00d9ff',
    transition: { duration: 0.2, ease: easeStandard },
  },
};

export const imageScaleHover = {
  whileHover: {
    scale: 1.08,
    transition: { duration: 0.6, ease: easeOutQuart },
  },
};

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: easeStandard },
};

export const clipReveal = {
  initial: { clipPath: 'inset(0 100% 0 0)' },
  animate: { clipPath: 'inset(0 0% 0 0)' },
  transition: { duration: 1, ease: easeOutExpo },
};

export const parallaxTransition = {
  y: [0, -100],
  transition: { duration: 1, ease: 'linear' },
};