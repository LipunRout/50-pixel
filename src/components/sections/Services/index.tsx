'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, User, Shirt, Briefcase, Calendar, Aperture } from 'lucide-react';
import Link from 'next/link';
import { portfolioCategories } from '@/data/portfolio';
import styles from './Services.module.scss';

const categoryIcons = {
  portrait: User,
  fashion: Shirt,
  commercial: Briefcase,
  events: Calendar,
};

export default function Categories() {
  return (
    <section id="categories" className={styles.categories} aria-labelledby="categories-heading">
      <header className={styles.sectionHeader}>
        <span className={styles.sectionLabel}>PHOTOGRAPHY CATEGORIES</span>
        <h2 id="categories-heading" className={styles.sectionTitle}>
          OUR <span className="accent">SPECIALTIES.</span>
        </h2>
        <p className={styles.sectionDescription}>
          Explore our diverse portfolio across multiple photography disciplines.
        </p>
      </header>

      <div className={styles.categoriesGrid} role="list">
        {portfolioCategories.map((category, index) => {
          const Icon = categoryIcons[category.id as keyof typeof categoryIcons] || Aperture;
          return (
            <motion.article
              key={category.id}
              className={styles.categoryCard}
              role="listitem"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Link href={category.href} className={styles.categoryImageWrapper} aria-label={`View ${category.label} portfolio`}>
                <motion.img
                  className={styles.categoryImage}
                  src={category.image}
                  alt=""
                  loading="lazy"
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
                <div className={styles.categoryOverlay}>
                  <div className={styles.categoryContent}>
                    <span className={styles.categoryLabel}>
                      <Icon className="inline-block mr-1 h-3 w-3" aria-hidden="true" />
                      {category.label.toUpperCase()}
                    </span>
                    <h3 className={styles.categoryName}>{category.label}</h3>
                    <p className={styles.categoryDescription}>{category.description}</p>
                    <Link href={category.href} className={styles.categoryLink}>
                      Explore
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Link>
              <span className={styles.categoryCount}>{category.count} Projects</span>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}