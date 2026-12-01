'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Aperture, MessageSquare, Send, Link as LinkIcon, Mail, ChevronUp } from 'lucide-react';
import styles from './Footer.module.scss';

const navColumns = [
  {
    title: 'Explore',
    links: [
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/about', label: 'About' },
      { href: '/services', label: 'Services' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Categories',
    links: [
      { href: '/portfolio?category=portrait', label: 'Portraits' },
      { href: '/portfolio?category=fashion', label: 'Fashion' },
      { href: '/portfolio?category=commercial', label: 'Commercial' },
      { href: '/portfolio?category=events', label: 'Events' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/about', label: 'Our Story' },
      { href: '/contact', label: 'Book a Session' },
      { href: '/services', label: 'Pricing' },
      { href: '/contact', label: 'Collaborate' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms of Service' },
      { href: '/cookies', label: 'Cookie Policy' },
    ],
  },
];

const socialLinks = [
  { href: 'https://instagram.com/50pixel', icon: MessageSquare, label: 'Instagram' },
  { href: 'https://twitter.com/50pixel', icon: Send, label: 'Twitter' },
  { href: 'https://linkedin.com/company/50pixel', icon: LinkIcon, label: 'LinkedIn' },
  { href: 'mailto:hello@50pixel.com', icon: Mail, label: 'Email' },
];

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [currentYear] = useState(2025);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.footerInner}>
        <div className={styles.footerBrand}>
          <Link href="/" className={styles.footerLogo} aria-label="50Pixel - Home">
            <Aperture className={styles.footerLogoMark} aria-hidden="true" />
            <span className={styles.footerLogoText}>
              50PIXEL
              <span className={styles.footerLogoAccent}>.</span>
            </span>
          </Link>
          <p className={styles.footerTagline}>
            Photography beyond the ordinary. Stories captured through light, perspective, and imagination.
          </p>
        </div>

        <nav className={styles.footerNav} aria-label="Footer navigation">
          {navColumns.map((column) => (
            <div key={column.title} className={styles.footerNavColumn}>
              <span className={styles.footerNavTitle}>{column.title}</span>
              {column.links.map((link) => (
                <Link key={link.href} href={link.href} className={styles.footerNavLink}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className={styles.footerSocial} aria-label="Social media links">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className={styles.footerSocialLink}
              aria-label={social.label}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <social.icon aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p className={styles.footerCopyright}>
          © {currentYear} 50Pixel. All rights reserved.
        </p>
        <div className={styles.footerLegal}>
          <Link href="/privacy" className={styles.footerLegalLink}>Privacy</Link>
          <Link href="/terms" className={styles.footerLegalLink}>Terms</Link>
          <Link href="/cookies" className={styles.footerLegalLink}>Cookies</Link>
        </div>
      </div>

      <button
        className={`${styles.backToTop} ${showBackToTop ? styles.visible : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <ChevronUp aria-hidden="true" />
      </button>
    </footer>
  );
}