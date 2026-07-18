import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { ServicesShowcase } from '@/components/sections/ServicesShowcase';
import { ServicesTeaser } from '@/components/sections/ServicesTeaser';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { Process } from '@/components/sections/Process';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Statistics } from '@/components/sections/Statistics';
import { Testimonials } from '@/components/sections/Testimonials';
import { CtaSection } from '@/components/sections/CtaSection';
import { ContactPreview } from '@/components/sections/ContactPreview';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'A premium creative studio crafting brand strategy, digital design, and high-performance web experiences.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <ServicesTeaser />
      <FeaturedWork />
      <Process />
      <WhyChooseUs />
      <Statistics />
      <Testimonials />
      <CtaSection />
      <ContactPreview />
    </>
  );
}
