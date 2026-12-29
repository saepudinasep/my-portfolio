'use client';

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { useLanguage } from '../language/LanguageProvider';

const arrowBtn =
  'w-10 h-10 shrink-0 rounded-full flex items-center justify-center border border-border bg-surface text-text transition-all duration-300 cursor-pointer hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-text';

export default function ProjectSlider({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ atStart: true, atEnd: true, size: 1, offset: 0 });
  const { t } = useLanguage();
  const count = Children.count(children);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, clientWidth, scrollWidth } = el;
    setState({
      atStart: scrollLeft <= 2,
      atEnd: scrollLeft + clientWidth >= scrollWidth - 2,
      size: clientWidth / scrollWidth,
      offset: scrollLeft / scrollWidth,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, count]);

  // geser satu "layar": 1 kartu di HP, 2 kartu di tablet/desktop
  const slide = (direction: 1 | -1) => {
    const el = trackRef.current;
    el?.scrollBy({ left: direction * el.clientWidth, behavior: 'smooth' });
  };

  const scrollable = !(state.atStart && state.atEnd);

  return (
    <div className='space-y-6'>
      <div
        ref={trackRef}
        onScroll={update}
        tabIndex={0}
        role='region'
        aria-label={t.projects.paginationLabel}
        className='flex gap-8 lg:gap-10 overflow-x-auto snap-x snap-mandatory py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
      >
        {Children.map(children, (child) => (
          <div className='snap-start shrink-0 basis-[85%] sm:basis-[70%] md:basis-[calc(50%-1rem)] lg:basis-[calc(50%-1.25rem)] *:h-full'>
            {child}
          </div>
        ))}
      </div>

      {scrollable && (
        <div className='flex items-center justify-center gap-4'>
          <button
            type='button'
            aria-label={t.projects.previousPage}
            disabled={state.atStart}
            onClick={() => slide(-1)}
            className={arrowBtn}
          >
            <LuChevronLeft className='w-5 h-5' />
          </button>
          <div className='relative h-1 w-40 overflow-hidden rounded-full bg-border' aria-hidden>
            <div
              className='absolute inset-y-0 rounded-full bg-primary'
              style={{ width: `${state.size * 100}%`, left: `${state.offset * 100}%` }}
            />
          </div>
          <button
            type='button'
            aria-label={t.projects.nextPage}
            disabled={state.atEnd}
            onClick={() => slide(1)}
            className={arrowBtn}
          >
            <LuChevronRight className='w-5 h-5' />
          </button>
        </div>
      )}
    </div>
  );
}
