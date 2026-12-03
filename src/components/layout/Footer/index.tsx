'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Aperture, ChevronUp, Link as LinkIcon, Mail, MessageSquare, Send } from 'lucide-react';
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
];

// TODO: confirm these accounts with the client
const socialLinks = [
  { href: 'https://instagram.com/50pixel', icon: MessageSquare, label: 'Instagram' },
  { href: 'https://twitter.com/50pixel', icon: Send, label: 'Twitter' },
  { href: 'https://linkedin.com/company/50pixel', icon: LinkIcon, label: 'LinkedIn' },
  { href: 'mailto:hello@50pixel.com', icon: Mail, label: 'Email' },
];

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo} aria-label="50Pixel - Home">
            <Aperture size={26} aria-hidden="true" /> 50PIXEL
          </Link>
          <p>
            Photography beyond the ordinary. Stories captured through light, perspective,
            and imagination.
          </p>
          <div className={styles.social}>
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav className={styles.nav} aria-label="Footer navigation">
          {navColumns.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              {column.links.map((link) => (
                <Link key={link.label} href={link.href}>{link.label}</Link>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <p className={styles.wordmark} aria-hidden="true">50Pixel</p>
      <p className={styles.copyright}>© 2026 Lexiva. All rights reserved. | Designed By Lipun .</p>

      <button
        type="button"
        className={`${styles.backToTop} ${showBackToTop ? styles.visible : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ChevronUp size={20} aria-hidden="true" />
      </button>
    </footer>
  );
}