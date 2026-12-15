'use client';

import ThemedDotGrid from '@/components/hero/ThemedDotGrid';
import LinkButton from '@/components/ui/LinkButton';
import Image from 'next/image';
import React from 'react';
import { LuArrowRight } from 'react-icons/lu';
import { useLanguage } from '@/components/language/LanguageProvider';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id='home'
      className='relative min-h-screen overflow-hidden flex items-center pt-30 py-10'
    >
      {/* background glow */}
      <div className='absolute top-1/4 left-1/3 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10' />

      {/* background */}
      <div className='inset-0 absolute'>
        <ThemedDotGrid />
      </div>

      {/* content */}
      <div className='relative z-10 w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-center'>
        {/* leftside */}
        <div className='space-y-6'>
          <span
            data-aos='fade-up'
            className='inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm border border-border'
          >
            {t.hero.badge}
          </span>
          <h1
            data-aos='fade-up'
            data-aos-delay='200'
            className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-text/90'
          >
            {t.hero.titleStart}
            <span className='text-primary/70'> {t.hero.titleHighlight}</span>
          </h1>

          <p
            data-aos='fade-up'
            data-aos-delay='400'
            className='text-text-muted max-w-lg tracking-wide'
          >
            {t.hero.description}
          </p>

          <div className='flex items-center gap-4 pt-2' data-aos='fade-up' data-aos-delay='600'>
            <LinkButton text={t.hero.getInTouch} href='#contact' rounded icon={LuArrowRight} />
            <LinkButton
              text={t.hero.viewProjects}
              href='#projects'
              rounded
              variant='outline'
            />
          </div>
        </div>
        {/* rightside */}
        <div className='flex justify-center lg:justify-end' data-aos='fade-left'>
          <div className='relative w-85 h-85 md:w-110 md:h-110 rounded-full bg-surface/80 backdrop-blur-md border border-border flex items-center justify-center'>
            {/* image glow */}
            <div className='absolute inset-0 rounded-full bg-primary/20 blur-2xl' />
            <Image
              fill
              sizes='(max-width: 767px) 340px, (max-width: 1023px) 440px, 440px'
              src='/images/profile.png'
              alt={t.hero.imageAlt}
              className='z-10 object-cover rounded-full'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
