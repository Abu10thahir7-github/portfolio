import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Star } from 'lucide-react';
import { hasCaseStudy, type Project } from '@/lib/data';

export default function ProjectCard({ project }: { project: Project }) {
  const caseStudy = hasCaseStudy(project);
  const hasLive = !!project.link;
  const external = !caseStudy && (hasLive || !!project.repo);

  return (
    <article className="group flex h-full flex-col">
      {/* Same frame for every card */}
      <Link
        href={caseStudy ? `/work/${project.slug}` : project.link || project.repo || '#'}
        target={external ? '_blank' : '_self'}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={`${caseStudy ? 'View case study for' : 'Visit'} ${project.name}`}
        className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden rounded-3xl bg-surface-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(min-width: 1024px) 33vw, 50vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {project.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-accent backdrop-blur-sm">
            <Star size={12} className="fill-accent" aria-hidden />
            Featured
          </span>
        )}
      </Link>

      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="line-clamp-1 font-display text-base font-bold transition-colors group-hover:text-accent sm:text-lg">
          {project.name}
        </h3>
        <span className="shrink-0 pt-1 font-mono-tech text-xs text-muted">{project.year}</span>
      </div>

      <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-xs text-muted sm:text-sm">
        {project.description}
      </p>

      {/* mt-auto keeps the links on the same line across every card in a row */}
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-3 text-[12px] font-medium">
        {caseStudy && (
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1 rounded-full bg-accent-dim/50 px-2.5 py-1 text-accent hover:underline"
          >
            Case Study <ArrowUpRight size={13} aria-hidden />
          </Link>
        )}

        {hasLive && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-muted hover:text-foreground"
          >
            Live Site <ArrowUpRight size={13} aria-hidden />
          </a>
        )}

        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-muted hover:text-foreground"
          >
            Source Code <ArrowUpRight size={13} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}