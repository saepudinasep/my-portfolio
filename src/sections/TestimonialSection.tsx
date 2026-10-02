import SectionHeader from '@/components/ui/SectionHeader';
import TestimonialCarousel from '@/components/testimonial/TestimonialCarousel';

const testimonials = [
  {
    name: 'David Okafor',
    role: 'Startup Founder',
    image: '/images/about.png',
    feedback: 'Working with Emmanuel was a great experience. He delivered a clean, scalable',
  },
  {
    name: 'David Okafor',
    role: 'Startup Founder',
    image: '/images/about.png',
    feedback: 'Working with Emmanuel was a great experience. He delivered a clean, scalable',
  },
  {
    name: 'David Okafor',
    role: 'Startup Founder',
    image: '/images/about.png',
    feedback: 'Working with Emmanuel was a great experience. He delivered a clean, scalable',
  },
  {
    name: 'David Okafor',
    role: 'Startup Founder',
    image: '/images/about.png',
    feedback: 'Working with Emmanuel was a great experience. He delivered a clean, scalable',
  },
];

export default function TestimonialSection() {
  return (
    <section id='testimonials' className='py-24 bg-background relative overflow-hidden'>
      {/* background glow */}
      <div className='absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10' />
      <div className='w-[90%] max-w-6xl mx-auto space-y-16'>
        <SectionHeader
          title='What people say about me'
          badge='Testimonials'
          description="Feedback from clients and collaborators 1've worked with on various projects."
        />
        <div data-aos='fade-up' data-aos-delay='100' data-aos-achor-placement='top-center'>
          <TestimonialCarousel items={testimonials} />
        </div>
      </div>
    </section>
  );
}
