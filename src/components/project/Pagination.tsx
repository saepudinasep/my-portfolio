'use client';

import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { useLanguage } from '../language/LanguageProvider';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// contoh: 1 … 4 5 6 … 12
function getPageItems(current: number, total: number): (number | 'ellipsis-start' | 'ellipsis-end')[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

  const items: (number | 'ellipsis-start' | 'ellipsis-end')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) items.push('ellipsis-start');
  for (let p = start; p <= end; p++) items.push(p);
  if (end < total - 1) items.push('ellipsis-end');

  items.push(total);
  return items;
}

const baseBtn =
  'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border transition-all duration-300 cursor-pointer';

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const { t } = useLanguage();

  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={t.projects.paginationLabel}
      className='flex items-center justify-center gap-2 pt-4'
    >
      <button
        type='button'
        aria-label={t.projects.previousPage}
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className={`${baseBtn} border-border bg-surface text-text hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-text`}
      >
        <LuChevronLeft className='w-5 h-5' />
      </button>

      {getPageItems(page, totalPages).map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type='button'
            aria-label={t.projects.page(item)}
            aria-current={item === page ? 'page' : undefined}
            onClick={() => onPageChange(item)}
            className={`${baseBtn} ${
              item === page
                ? 'bg-primary text-on-primary border-primary'
                : 'border-border bg-surface text-text hover:border-primary hover:text-primary'
            }`}
          >
            {item}
          </button>
        ) : (
          <span key={item} className='w-6 text-center text-text-muted select-none'>
            …
          </span>
        ),
      )}

      <button
        type='button'
        aria-label={t.projects.nextPage}
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className={`${baseBtn} border-border bg-surface text-text hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-text`}
      >
        <LuChevronRight className='w-5 h-5' />
      </button>
    </nav>
  );
}
