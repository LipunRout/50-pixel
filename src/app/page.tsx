'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import FeaturedWork from '@/components/sections/FeaturedWork';
import CreativeStatement from '@/components/sections/AboutPreview';
import Categories from '@/components/sections/Services';
import ServicesPreview from '@/components/sections/Services/ServicesPreview';
import ContactCTA from '@/components/sections/ContactCTA';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <Hero />
        <FeaturedWork />
        <CreativeStatement />
        <Categories />
        <ServicesPreview />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}