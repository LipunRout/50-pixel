'use client';

import { motion } from 'framer-motion';
import { User, Shirt, Briefcase, Calendar, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import styles from './ServicesPreview.module.scss';

const services = [
  {
    id: 'portraits',
    icon: User,
    name: 'Portrait Sessions',
    description: 'Intimate, editorial-style portraits for individuals, artists, and professionals. Studio or location.',
    features: ['60-90 minute session', '15+ retouched images', 'Online gallery delivery', 'Print release included'],
    href: '/contact?service=portraits',
  },
  {
    id: 'fashion',
    icon: Shirt,
    name: 'Fashion & Editorial',
    description: 'High-end fashion editorials, lookbooks, and commercial campaigns. Full production support available.',
    features: ['Creative direction', 'Styling & makeup team', 'Location scouting', 'Usage rights negotiation'],
    href: '/contact?service=fashion',
  },
  {
    id: 'commercial',
    icon: Briefcase,
    name: 'Commercial Shoots',
    description: 'Product, architectural, and brand photography for discerning commercial clients worldwide.',
    features: ['Pre-production planning', 'Post-production retouching', 'Multi-format delivery', 'Global usage rights'],
    href: '/contact?service=commercial',
  },
  {
    id: 'events',
    icon: Calendar,
    name: 'Event Coverage',
    description: 'Authentic documentary coverage for corporate events, celebrations, and lifestyle occasions.',
    features: ['Full-day coverage', 'Same-day selects', 'Highlight reel', 'Print products available'],
    href: '/contact?service=events',
  },
];

export default function ServicesPreview() {
  return (
    <section id="services" className={styles.servicesPreview} aria-labelledby="services-heading">
      <header className={styles.sectionHeader}>
        <span className={styles.sectionLabel}>PHOTOGRAPHY SERVICES</span>
        <h2 id="services-heading" className={styles.sectionTitle}>
          SERVICES <span className="accent">TAILORED TO YOU.</span>
        </h2>
        <p className={styles.sectionDescription}>
          From intimate portraits to global campaigns. Every project receives the same 
          dedication to craft and storytelling.
        </p>
      </header>

      <div className={styles.servicesGrid} role="list">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.article
              key={service.id}
              className={styles.serviceCard}
              role="listitem"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className={styles.serviceIcon} aria-hidden="true">
                <Icon />
              </div>
              <h3 className={styles.serviceName}>{service.name}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
              
              <ul className={styles.serviceFeatures} aria-label={`${service.name} features`}>
                {service.features.map((feature, i) => (
                  <li key={i} className={styles.serviceFeature}>{feature}</li>
                ))}
              </ul>
              
              <Link href={service.href} className={styles.serviceLink}>
                Inquire
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}