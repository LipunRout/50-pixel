'use client';

import { Mail, MessageSquare, MapPin, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import styles from './ContactCTA.module.scss';

export default function ContactCTA() {
  return (
    <section id="contact" className={styles.contactCTA} aria-labelledby="contact-heading">
      <div className={styles.ctaBackground} aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1492052728306-f710aba484e4?w=1920&q=80"
          alt=""
          className={styles.ctaBgImage}
        />
        <div className={styles.ctaBgGradient} />
      </div>

      <div className={styles.ctaContent}>
        <span className={styles.ctaLabel}>GET IN TOUCH</span>
        <h2 id="contact-heading" className={styles.ctaHeadline}>
          HAVE A STORY<br />
          <span className="accent">WORTH CAPTURING?</span>
        </h2>
        <p className={styles.ctaDescription}>
          We&apos;re always excited to hear about new projects. Whether you have a clear brief 
          or just the seed of an idea, let&apos;s start a conversation.
        </p>

        <div className={styles.ctaActions}>
          <Link href="/contact" className={styles.ctaPrimaryBtn}>
            Start a Project
            <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/portfolio" className={styles.ctaSecondaryBtn}>
            View Portfolio
          </Link>
        </div>

        <div className={styles.ctaContactInfo}>
          <a href="mailto:hello@50pixel.com" className={styles.contactItem}>
            <Mail className={styles.contactIcon} aria-hidden="true" />
            <span className={styles.contactLabel}>EMAIL</span>
            <span className={styles.contactValue}>hello@50pixel.com</span>
          </a>
          <a href="https://instagram.com/50pixel" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
            <MessageSquare className={styles.contactIcon} aria-hidden="true" />
            <span className={styles.contactLabel}>INSTAGRAM</span>
            <span className={styles.contactValue}>@50pixel</span>
          </a>
          <address className={styles.contactItem}>
            <MapPin className={styles.contactIcon} aria-hidden="true" />
            <span className={styles.contactLabel}>STUDIO</span>
            <span className={styles.contactValue}>NYC · LONDON · WORLDWIDE</span>
          </address>
        </div>
      </div>
    </section>
  );
}