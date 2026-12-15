'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LuChevronLeft, LuChevronRight, LuQuote } from 'react-icons/lu';
import { useLanguage } from '../language/LanguageProvider';

interface Testimonial {
  name: string;
  role: string;
  image: string;
  feedback: string;
}

const navBtn =
  'w-10 h-10 rounded-full flex items-center justify-center border border-border bg-surface text-text transition-all duration-300 cursor-pointer hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-text';

export default function TestimonialCarousel({ items }: { items: readonly Testimonial[] }) {
  const { t } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; startScroll: number } | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  // lebar 1 slide + gap, dihitung dari posisi slide pertama dan kedua
  const getStep = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || el.children.length === 0) return 0;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement | undefined;
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  }, []);

  const measure = useCallback(() => {
    const el = scrollerRef.current;
    const step = getStep();
    if (!el || !step) return;
    const first = el.children[0] as HTMLElement;
    const gap = step - first.offsetWidth;
    const perView = Math.max(1, Math.round((el.clientWidth + gap) / step));
    const max = Math.max(0, items.length - perView);
    setMaxIndex(max);
    setActiveIndex(Math.min(max, Math.max(0, Math.round(el.scrollLeft / step))));
  }, [getStep, items.length]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    // ResizeObserver langsung memanggil measure() sekali saat observe() dipasang
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      if (!el) return;
      const clamped = Math.min(maxIndex, Math.max(0, index));
      el.scrollTo({ left: clamped * getStep(), behavior: 'smooth' });
    },
    [getStep, maxIndex],
  );

  // swipe via sentuhan / trackpad ditangani native (scroll-snap).
  // drag dengan mouse ditangani manual di bawah ini.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;
    drag.current = { startX: e.clientX, startScroll: el.scrollLeft };
    el.style.scrollSnapType = 'none';
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!drag.current || !el) return;
    el.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
  };

  const endDrag = () => {
    const el = scrollerRef.current;
    if (!drag.current || !el) return;
    drag.current = null;
    el.style.scrollSnapType = '';
    const step = getStep();
    if (step) scrollToIndex(Math.round(el.scrollLeft / step));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    }
  };

  const showControls = maxIndex > 0;

  return (
    <div className='space-y-8'>
      <div
        ref={scrollerRef}
        role='region'
        aria-roledescription='carousel'
        aria-label={t.testimonials.carouselLabel}
        tabIndex={0}
        onScroll={measure}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className='relative flex gap-8 overflow-x-auto snap-x snap-mandatory py-4 select-none cursor-grab active:cursor-grabbing outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      >
        {items.map((item, index) => (
          <div
            key={index}
            className='flex shrink-0 snap-start basis-full md:basis-[calc((100%-2rem)/2)]'
          >
            <div className='group relative flex w-full flex-col p-6 rounded-2xl bg-surface border border-border transition-all duration-300 hover:-translate-y-1 hover:bg-primary/40 hover:shadow-lg'>
              <LuQuote className='absolute top-5 right-5 text-primary/10 w-10 h-10' />

              <p className='text-text-soft leading-relaxed mb-6 pr-12'>
                &ldquo;{item.feedback}&rdquo;
              </p>
              <div className='mt-auto flex items-center gap-4'>
                <Image
                  width={50}
                  height={50}
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  className='w-12 h-12 rounded-full object-cover border border-border'
                />
                <div>
                  <h4 className='text-text font-semibold group-hover:text-primary transition'>
                    {item.name}
                  </h4>
                  <p className='text-sm text-text-muted'>{item.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showControls && (
        <div className='flex items-center justify-center gap-4'>
          <button
            type='button'
            aria-label={t.testimonials.previous}
            disabled={activeIndex === 0}
            onClick={() => scrollToIndex(activeIndex - 1)}
            className={navBtn}
          >
            <LuChevronLeft className='w-5 h-5' />
          </button>

          <div className='flex items-center gap-2'>
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                type='button'
                aria-label={t.testimonials.goTo(i + 1)}
                aria-current={i === activeIndex ? 'true' : undefined}
                onClick={() => scrollToIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex ? 'w-6 bg-primary' : 'w-2 bg-border hover:bg-primary/50'
                }`}
              />
            ))}
          </div>

          <button
            type='button'
            aria-label={t.testimonials.next}
            disabled={activeIndex === maxIndex}
            onClick={() => scrollToIndex(activeIndex + 1)}
            className={navBtn}
          >
            <LuChevronRight className='w-5 h-5' />
          </button>
        </div>
      )}
    </div>
  );
}
