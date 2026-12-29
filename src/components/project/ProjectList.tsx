'use client';

import { useMemo, useState } from 'react';
import { LuSearch, LuX } from 'react-icons/lu';
import ProjectCard from './ProjectCard';
import ProjectSlider from './ProjectSlider';
import { useLanguage } from '../language/LanguageProvider';

interface Project {
  title: string;
  description: string;
  liveURL: string;
  githubURL: string;
  image: string;
  tags: readonly string[];
}

export default function ProjectList({ projects }: { projects: readonly Project[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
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

  const isFiltering = query.trim() !== '' || category !== null;

  const handleQuery = (value: string) => {
    setQuery(value);
  };

  const handleCategory = (value: string) => {
    setCategory(value === allCategory ? null : value);
  };

  const resetFilters = () => {
    setQuery('');
    setCategory(null);
  };

  return (
    <div data-aos='fade-up' className='space-y-10'>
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
      {filtered.length > 0 ? (
        // key: slider kembali ke awal setiap kali filter berubah
        <ProjectSlider key={`${category}-${query}`}>
          {filtered.map(({ project, id }) => (
            <ProjectCard key={id} {...project} />
          ))}
        </ProjectSlider>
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
    </div>
  );
}
