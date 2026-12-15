'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import TestimonialCarousel from '@/components/testimonial/TestimonialCarousel';
import { useLanguage } from '@/components/language/LanguageProvider';

export default function TestimonialSection() {
  const { t } = useLanguage();

  return (
    <section
      id='testimonials'
      className='pt-4 pb-24 bg-background relative overflow-hidden'
    >
      {/* background glow */}
      <div className='absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10' />
      <div className='w-[90%] max-w-6xl mx-auto space-y-16'>
        <SectionHeader
          title={t.testimonials.title}
          badge={t.testimonials.badge}
          description={t.testimonials.description}
        />
        <div data-aos='fade-up' data-aos-delay='100' data-aos-achor-placement='top-center'>
          <TestimonialCarousel items={t.testimonials.items} />
        </div>
      </div>
    </section>
  );
}
