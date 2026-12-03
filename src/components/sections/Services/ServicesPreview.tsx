import Link from 'next/link';
import { ArrowUpRight, Briefcase, Calendar, Shirt, User } from 'lucide-react';
import styles from './ServicesPreview.module.scss';

const services = [
  {
    id: 'portraits', icon: User, name: 'Portrait Sessions',
    description: 'Intimate, editorial-style portraits for individuals, artists, and professionals. Studio or location.',
    features: ['60-90 minute session', '15+ retouched images', 'Online gallery delivery', 'Print release included'],
  },
  {
    id: 'fashion', icon: Shirt, name: 'Fashion & Editorial',
    description: 'High-end fashion editorials, lookbooks, and commercial campaigns. Full production support available.',
    features: ['Creative direction', 'Styling & makeup team', 'Location scouting', 'Usage rights negotiation'],
  },
  {
    id: 'commercial', icon: Briefcase, name: 'Commercial Shoots',
    description: 'Product, architectural, and brand photography for discerning commercial clients worldwide.',
    features: ['Pre-production planning', 'Post-production retouching', 'Multi-format delivery', 'Global usage rights'],
  },
  {
    id: 'events', icon: Calendar, name: 'Event Coverage',
    description: 'Authentic documentary coverage for corporate events, celebrations, and lifestyle occasions.',
    features: ['Full-day coverage', 'Same-day selects', 'Highlight reel', 'Print products available'],
  },
];

export default function ServicesPreview() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <header className={styles.header}>
        <p className={styles.label}>Photography Services</p>
        <h2 id="services-heading" className={styles.title}>
          Services <em>tailored to you.</em>
        </h2>
        <p className={styles.intro}>
          From intimate portraits to global campaigns. Every project receives the same
          dedication to craft and storytelling.
        </p>
      </header>

      <ul className={styles.list}>
        {services.map(({ id, icon: Icon, name, description, features }) => (
          <li key={id} className={styles.row}>
            <span className={styles.icon}>
              <Icon size={22} aria-hidden="true" />
            </span>
            <div>
              <h3 className={styles.name}>{name}</h3>
              <p className={styles.text}>{description}</p>
            </div>
            <ul className={styles.features} aria-label={`${name} features`}>
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Link href={`/contact?service=${id}`} className={styles.inquire} aria-label={`Inquire about ${name}`}>
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}