import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, MessageSquare } from 'lucide-react';
import styles from './ContactCTA.module.scss';

export default function ContactCTA() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.panel}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero/50pixel-12.jpg" alt="" loading="lazy" className={styles.background} />

        <p className={styles.label}>Get in touch</p>
        <h2 id="contact-heading" className={styles.title}>
          Have a story <em>worth capturing?</em>
        </h2>
        <p className={styles.text}>
          We&apos;re always excited to hear about new projects. Whether you have a clear brief
          or just the seed of an idea, let&apos;s start a conversation.
        </p>

        <div className={styles.actions}>
          <Link href="/contact" className={styles.primary}>
            Start a Project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/portfolio" className={styles.secondary}>View Portfolio</Link>
        </div>

        <div className={styles.info}>
          <a href="mailto:hello@50pixel.com">
            <Mail size={16} aria-hidden="true" /> hello@50pixel.com
          </a>
          <a href="https://instagram.com/50pixel" target="_blank" rel="noopener noreferrer">
            <MessageSquare size={16} aria-hidden="true" /> @50pixel
          </a>
          <span>
            <MapPin size={16} aria-hidden="true" /> NYC · London · Worldwide
          </span>
        </div>
      </div>
    </section>
  );
}