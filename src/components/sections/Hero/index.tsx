'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Italiana } from 'next/font/google';
import { Aperture, ChevronDown } from 'lucide-react';
import styles from './Hero.module.scss';

const InfiniteGallery = dynamic(
  () => import('@/components/ui/3d-gallery-photography'),
  { ssr: false },
);

const wordmark = Italiana({ subsets: ['latin'], weight: '400', display: 'swap' });

const IMAGE_COUNT = 24;

// Defined outside the component so the array stays stable
const images = Array.from({ length: IMAGE_COUNT }, (_, i) => {
  const id = String(i + 1).padStart(2, '0');
  return { src: `/images/hero/50pixel-${id}.jpg`, alt: `50Pixel photograph ${id}` };
});

// TODO: confirm these figures with the client before launch
const stats = [
  { number: '150+', label: 'Projects Delivered' },
  { number: '12+', label: 'Years Experience' },
  { number: '24', label: 'Countries Shot In' },
  { number: '50+', label: 'Awards Won' },
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.stage}>
        <div className={styles.gallery} aria-hidden="true">
          <InfiniteGallery images={images} className={styles.canvas} />
        </div>
        <div className={styles.vignette} aria-hidden="true" />

        <div className={styles.content}>
          <p className={styles.badge}>Visual Storytelling</p>
          <h1 id="hero-heading" className={`${styles.title} ${wordmark.className}`}>
            <span className={styles.number}>50</span>Pixel
          </h1>
          <p className={styles.tagline}>We frame what matters.</p>
          <p className={styles.description}>
            Photography beyond the ordinary. Stories captured through light,
            perspective, and imagination.
          </p>
          <div className={styles.actions}>
            <Link href="/portfolio" className={styles.primary}>
              View Selected Work
              <Aperture size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={styles.secondary}>
              Start a Project
            </Link>
          </div>
        </div>

        <div className={styles.footer}>
          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.number}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.scroll} aria-hidden="true">
            Scroll to explore <ChevronDown size={16} />
          </p>
        </div>
      </div>
    </section>
  );
}