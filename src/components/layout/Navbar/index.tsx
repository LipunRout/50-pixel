'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Aperture } from 'lucide-react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import styles from './Navbar.module.scss';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

const COLLAPSE_AFTER = 150;
const EXPAND_AFTER_SCROLL_UP = 80;

export default function Navbar() {
  const pathname = usePathname();
  const [isExpanded, setExpanded] = useState(true);
  // The menu is open only on the page where it was opened
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const isMenuOpen = menuPath === pathname;
  const turningPoint = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    if (isMenuOpen) return;
    if (isExpanded) {
      // Track the highest point, then collapse on downward scrolling
      if (y > COLLAPSE_AFTER && y > turningPoint.current + 10) setExpanded(false);
      turningPoint.current = y;
    } else if (y > turningPoint.current) {
      turningPoint.current = y;
    } else if (turningPoint.current - y > EXPAND_AFTER_SCROLL_UP || y < 20) {
      turningPoint.current = y;
      setExpanded(true);
    }
  });

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuPath(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <MotionConfig reducedMotion="user">
      <header className={styles.header}>
        <motion.div
          className={styles.pill}
          initial={false}
          animate={{ width: isExpanded ? 'auto' : '3.25rem' }}
          transition={{ type: 'spring', damping: 24, stiffness: 260 }}
        >
          <motion.div
            className={styles.content}
            inert={!isExpanded}
            animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -20 }}
          >
            <Link href="/" className={styles.logo} aria-label="50Pixel - Home">
              <Aperture className={styles.logoMark} aria-hidden="true" />
              <span>
                50PIXEL<span className={styles.logoAccent}>.</span>
              </span>
            </Link>

            <nav className={styles.links} aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={styles.link}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                >
                  {isActive(link.href) && (
                    <motion.span layoutId="nav-active" className={styles.highlight} />
                  )}
                  <span>{link.label}</span>
                </Link>
              ))}
            </nav>

            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMenuPath(isMenuOpen ? null : pathname)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </motion.div>

          {!isExpanded && (
            <button
              type="button"
              className={styles.expandButton}
              onClick={() => {
                turningPoint.current = window.scrollY;
                setExpanded(true);
              }}
              aria-label="Show navigation"
            >
              <Menu size={22} />
            </button>
          )}
        </motion.div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id="mobile-menu"
              className={styles.mobileMenu}
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.2 }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={styles.mobileLink}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  onClick={() => setMenuPath(null)}
                >
                  {link.label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}