'use client';

import Image from 'next/image';
import React from 'react';
import { LuCode, LuDatabase, LuRocket } from 'react-icons/lu';
import { useLanguage } from '@/components/language/LanguageProvider';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id='about' className='pt-4 pb-24 overflow-hidden relative'>
      {/* background glow */}
      <div className='absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10' />
      <div className='w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
        {/* leftside */}
        <div
          data-aos='fade-right'
          data-aos-delay='100'
          data-aos-anchor-placement='top-center'
          className='flex justify-center lg:justify-start'
        >
          <div className='relative w-85 h-85 md:w-120 md:h-120 rounded-2xl bg-surface/80 backdrop-blur-md border border-border flex items-center justify-center'>
            <div className='absolute inset-0 rounded-2xl bg-primary/10 blur-2xl' />
            <div className='w-[85%] h-[85%] relative'>
              <Image
                fill
                sizes='(max-width: 767px) 289px, (max-width: 1023px) 408px, 408px'
                src='/images/about.png'
                alt={t.about.imageAlt}
                className='z-10 object-cover rounded-xl'
              />
            </div>
          </div>
        </div>

        {/* rightside */}
        <div
          data-aos='fade-left'
          data-aos-delay='100'
          data-aos-anchor-placement='top-center'
          className='space-y-6'
        >
          <span className='text-sm text-primary bg-primary/10 px-4 py-1.5 rounded-full border border-border inline-block'>
            {t.about.badge}
          </span>

          <h2 className='text-3xl md:text-4xl font-bold text-text leading-tight'>
            {t.about.title}
          </h2>

          <p className='text-gray-400 max-w-xl'>
            {t.about.paragraph1}
          </p>
          <p className='text-gray-400 max-w-xl'>
            {t.about.paragraph2}
          </p>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4'>
            <div className='p-4 rounded-xl bg-surface border border-border text-center'>
              <LuCode className='mx-auto mb-2 text-primary w-6 h-6' />
              <p className='text-text text-sm'>{t.about.cleanCode}</p>
            </div>
            <div className='p-4 rounded-xl bg-surface border border-border text-center'>
              <LuDatabase className='mx-auto mb-2 text-primary w-6 h-6' />
              <p className='text-text text-sm'>{t.about.fullstackApps}</p>
            </div>
            <div className='p-4 rounded-xl bg-surface border border-border text-center'>
              <LuRocket className='mx-auto mb-2 text-primary w-6 h-6' />
              <p className='text-text text-sm'>{t.about.performance}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
