import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Eye, Heart, Lightbulb } from 'lucide-react';
import styles from './AboutPreview.module.scss';

// Paste your current portrait's src here
const PORTRAIT = '/images/hero/50pixel-03.jpg';

const values = [
  { icon: Eye, title: 'Authentic Perspective', text: 'Capturing genuine moments without artificial staging.' },
  { icon: Lightbulb, title: 'Cinematic Lighting', text: 'Mastering light to sculpt emotion and depth.' },
  { icon: Heart, title: 'Human Connection', text: 'Building trust to reveal true character.' },
];

export default function AboutPreview() {
  return (
    <section className={styles.section} aria-labelledby="about-heading">
      <figure className={styles.media}>
        <div className={styles.frame}>
          <Image
            src={PORTRAIT}
            alt="Photographer with a camera"
            fill
            sizes="(max-width: 899px) 100vw, 45vw"
            className={styles.image}
          />
        </div>

        <p className={styles.badge}>
          <strong>12+</strong>
          <span>Years experience</span>
        </p>

        <figcaption className={styles.quote}>
          <blockquote>
            “The camera is an instrument that teaches people how to see without a camera.”
          </blockquote>
          <cite>Dorothea Lange</cite>
        </figcaption>
      </figure>

      <div className={styles.content}>
        <p className={styles.eyebrow}>The Photographer</p>
        <h2 id="about-heading" className={styles.title}>
          The eye behind <em>the frame.</em>
        </h2>
        <p className={styles.lead}>
          With over a decade of experience spanning editorial, commercial, and fine art
          photography, the lens has been a tool for understanding the world.
        </p>
        <p className={styles.text}>
          Based between New York and London, available for assignments worldwide. Every
          project begins with listening—understanding your vision before the first frame
          is captured.
        </p>

        <ul className={styles.values}>
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className={styles.value}>
              <span className={styles.icon}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <Link href="/about" className={styles.primary}>
            Read full story <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/contact" className={styles.secondary}>
            Book a session
          </Link>
        </div>
      </div>
    </section>
  );
}