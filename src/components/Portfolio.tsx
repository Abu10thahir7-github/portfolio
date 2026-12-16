'use client';

import { useMemo, useState } from 'react';
import { isGraphic, projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import GraphicCard from '@/components/GraphicCard';

const filters = ['All', 'UI/UX', 'Graphic Design', 'Web', 'Freelance', 'Learning'] as const;

export default function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>('All');

  const visible = useMemo(() => {
    const filtered =
      active === 'All' ? projects : projects.filter(p => p.categories.includes(active));
    // Featured projects surface first within the current filter
    return [...filtered].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
  }, [active]);

  const otherItems = visible.filter(p => !isGraphic(p));
  const graphicItems = visible.filter(isGraphic);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="border-b border-border pb-12 sm:px-10 lg:px-16"
    >
      <header className="flex flex-wrap items-end justify-between gap-6 px-6 py-15 pb-5 sm:px-0">
        <div>
          <p className="font-mono-tech text-sm text-accent">02 · Selected Work</p>
          <h2 id="portfolio-heading" className="mt-2 font-display text-4xl font-bold sm:text-3xl">
            My <span className="text-accent">Work</span>
          </h2>
        </div>

        <div
          className="flex w-full gap-2 overflow-auto rounded-full border border-border bg-surface p-1.5 md:w-fit"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filters.map(f => (
            <button
              key={f}
              role="tab"
              aria-selected={active === f}
              onClick={() => setActive(f)}
              className={`text-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === f ? 'bg-accent text-black' : 'text-muted hover:text-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      {/* Websites and apps */}
      {otherItems.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-8 px-3 sm:px-0 lg:grid-cols-3">
          {otherItems.map(project => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}

      {/* Graphic design */}
      {graphicItems.length > 0 && (
        <div className={otherItems.length > 0 ? 'mt-14' : 'mt-5'}>
          {otherItems.length > 0 && (
            <h3 className="mb-5 px-6 font-display text-2xl font-bold sm:px-0">
              Graphic <span className="text-accent">Design</span>
            </h3>
          )}
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 px-3 sm:px-0 lg:grid-cols-4">
            {graphicItems.map(project => (
              <GraphicCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}