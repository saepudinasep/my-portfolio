'use client';

import ProjectList from '@/components/project/ProjectList';
import SectionHeader from '@/components/ui/SectionHeader';
import { useLanguage } from '@/components/language/LanguageProvider';

export default function ProjectSection() {
  const { t } = useLanguage();

  return (
    <section id='projects' className='pt-4 pb-24 relative'>
      {/* background glow */}
      <div className='absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl bg-primary/10' />
      <div className='w-[90%] max-w-6xl mx-auto space-y-12'>
        <SectionHeader
          title={t.projects.title}
          highlight={t.projects.highlight}
          badge={t.projects.badge}
          description={t.projects.description}
        />
        <ProjectList projects={t.projects.items} />
      </div>
    </section>
  );
}
