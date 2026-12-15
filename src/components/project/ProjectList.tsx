'use client';

import { useMemo, useRef, useState } from 'react';
import { LuSearch, LuX } from 'react-icons/lu';
import ProjectCard from './ProjectCard';
import Pagination from './Pagination';
import { useLanguage } from '../language/LanguageProvider';

// Jumlah project per halaman — ubah sesuai kebutuhan
const PROJECTS_PER_PAGE = 6;
interface Project {
  title: string;
  description: string;
  liveURL: string;
  githubURL: string;
  image: string;
  tags: readonly string[];
}

export default function ProjectList({ projects }: { projects: readonly Project[] }) {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const allCategory = t.projects.all;

  // kategori diambil otomatis dari semua tags project (tanpa duplikat)
  const categories = useMemo(
    () => [allCategory, ...Array.from(new Set(projects.flatMap((p) => p.tags)))],
    [allCategory, projects],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .map((project, id) => ({ project, id }))
      .filter(
        ({ project }) =>
          (category === null || project.tags.includes(category)) &&
          (q === '' || project.title.toLowerCase().includes(q)),
      );
  }, [projects, query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PROJECTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PROJECTS_PER_PAGE;
  const visible = filtered.slice(start, start + PROJECTS_PER_PAGE);
  const isFiltering = query.trim() !== '' || category !== null;

  const handleQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const handleCategory = (value: string) => {
    setCategory(value === allCategory ? null : value);
    setPage(1);
  };

  const resetFilters = () => {
    setQuery('');
    setCategory(null);
    setPage(1);
  };

  const handlePageChange = (next: number) => {
    setPage(next);
    rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rootRef} data-aos='fade-up' className='scroll-mt-28 space-y-10'>
      {/* filters */}
      <div className='space-y-5'>
        {/* search */}
        <div className='relative w-full max-w-md mx-auto'>
          <LuSearch className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none' />
          <input
            type='text'
            value={query}
            onChange={(e) => handleQuery(e.target.value)}
            placeholder={t.projects.searchPlaceholder}
            aria-label={t.projects.searchLabel}
            className='w-full pl-12 pr-11 py-3 rounded-full bg-surface border border-border text-text placeholder:text-text-muted outline-none focus:border-primary transition'
          />
          {query && (
            <button
              type='button'
              aria-label={t.projects.clearSearch}
              onClick={() => handleQuery('')}
              className='absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-text-muted hover:text-primary transition cursor-pointer'
            >
              <LuX className='w-4 h-4' />
            </button>
          )}
        </div>

        {/* category */}
        <div
          className='flex flex-wrap items-center justify-center gap-2'
          role='group'
          aria-label={t.projects.filterLabel}
        >
          {categories.map((item) => (
            <button
              key={item}
              type='button'
              aria-pressed={item === allCategory ? category === null : item === category}
              onClick={() => handleCategory(item)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-300 cursor-pointer ${
                (item === allCategory ? category === null : item === category)
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface text-text-soft border-border hover:border-primary hover:text-primary'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {isFiltering && (
          <p className='text-center text-sm text-text-muted' aria-live='polite'>
            {t.projects.found(filtered.length)}
          </p>
        )}
      </div>

      {/* list */}
      {visible.length > 0 ? (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10'>
          {visible.map(({ project, id }, index) => (
            <div
              key={id}
              className='animate-fade-in-up'
              style={{ animationDelay: `${(index % 2) * 80}ms` }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      ) : (
        <div className='py-16 text-center space-y-4 rounded-2xl border border-dashed border-border bg-surface/50'>
          <p className='text-text font-medium'>{t.projects.noProjects}</p>
          <p className='text-sm text-text-muted'>{t.projects.noProjectsDescription}</p>
          <button
            type='button'
            onClick={resetFilters}
            className='px-5 py-2 rounded-full text-sm font-medium border border-border text-text hover:border-primary hover:text-primary transition cursor-pointer'
          >
            {t.projects.resetFilters}
          </button>
        </div>
      )}

      <Pagination page={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  );
}
