import Link from 'next/link';
import { ArrowUpRight, Aperture, Briefcase, Calendar, Shirt, User } from 'lucide-react';
import { portfolioCategories } from '@/data/portfolio';
import styles from './Services.module.scss';

const categoryIcons = { portrait: User, fashion: Shirt, commercial: Briefcase, events: Calendar };

export default function Categories() {
  return (
    <section id="categories" className={styles.categories} aria-labelledby="categories-heading">
      <header className={styles.header}>
        <p className={styles.label}>Photography Categories</p>
        <h2 id="categories-heading" className={styles.title}>
          Our <em>specialties.</em>
        </h2>
        <p className={styles.intro}>
          Explore our diverse portfolio across multiple photography disciplines.
        </p>
      </header>

      <ul className={styles.grid}>
        {portfolioCategories.map((category) => {
          const Icon = categoryIcons[category.id as keyof typeof categoryIcons] || Aperture;
          return (
            <li key={category.id}>
              <Link href={category.href} className={styles.card}>
                <div className={styles.frame}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={category.image} alt="" loading="lazy" className={styles.image} />
                  <span className={styles.count}>{category.count} projects</span>
                </div>
                <span className={styles.icon}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className={styles.name}>{category.label}</h3>
                <p className={styles.text}>{category.description}</p>
                <span className={styles.explore}>
                  Explore <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}