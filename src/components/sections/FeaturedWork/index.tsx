import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './FeaturedWork.module.scss';

// TODO: replace with the client's real photos, titles and categories
const works = [3, 7, 11, 14, 19].map((n, i) => ({
  src: `/images/hero/50pixel-${String(n).padStart(2, '0')}.jpg`,
  title: `Frame ${String(i + 1).padStart(2, '0')}`,
  category: 'Selected work',
}));

export default function FeaturedWork() {
  return (
    <section className={styles.section} aria-labelledby="featured-heading">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Selected Work</p>
          <h2 id="featured-heading" className={styles.title}>
            Selected <em>perspectives.</em>
          </h2>
        </div>
        <p className={styles.intro}>
          A collection of moments, perspectives, and stories captured through the lens.
        </p>
      </header>

      <ul className={styles.panels}>
        {works.map((work) => (
          <li key={work.src} className={styles.panel}>
            <Link href="/portfolio" className={styles.card}>
              <Image
                src={work.src}
                alt={work.title}
                fill
                sizes="(max-width: 767px) 80vw, 55vw"
                className={styles.image}
              />
              <span className={styles.caption}>
                <span className={styles.category}>{work.category}</span>
                <span className={styles.name}>{work.title}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link href="/portfolio" className={styles.all}>
        View all work <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </section>
  );
}