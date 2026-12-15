'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/components/language/LanguageProvider';

export default function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id='experience' className='pt-4 pb-32 relative overflow-hidden'>
      {/* background glow */}
      <div className='absolute top-1/2 left-1/4 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10' />
      <div className='container mx-auto px-6 relative z-10'>
        <SectionHeader
          title={t.experience.title}
          highlight={t.experience.highlight}
          badge={t.experience.badge}
          description={t.experience.description}
        />

        <div className='relative mt-14'>
          <div className='absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_color-mix(in_srgb,var(--c-primary)_35%,transparent)]' />
          <div className='space-y-12'>
            {[t.experience].map((exp, index) => (
              <div
                data-aos='flip-right'
                data-aos-anchor-placement='top-center'
                key={index}
                className='relative grid md:grid-cols-2 gap-8'
              >
                <div className='absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10'>
                  <span className='absolute inset-0 rounded-full bg-primary animate-ping opacity-75' />
                </div>
                {/* content */}
                <div
                  className={`pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:col-start-2 md:pl-16'}`}
                >
                  <div className='p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500'>
                    <span className='text-primary text-sm font-medium'>{exp.period}</span>
                    <h3 className='text-xl font-semibold mt-2'>{exp.role}</h3>
                    <p className='text-text-soft'>{exp.company}</p>
                    <ul className='mt-4 space-y-2 text-sm text-text-muted'>
                      {exp.responsibilities.map((responsibility, responsibilityIndex) => (
                        <li
                          key={responsibilityIndex}
                          className='relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary'
                        >
                          {responsibility}
                        </li>
                      ))}
                    </ul>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}
                    >
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className='px-3 py-1 bg-surface text-xs rounded-full text-text-soft'
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
