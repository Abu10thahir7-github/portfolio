import Image from 'next/image';
import Link from 'next/link';
import { Images } from 'lucide-react';
import { hasCaseStudy, type Project } from '@/lib/data';

export default function GraphicCard({ project }: { project: Project }) {
  const count = project.artworks?.length ?? 0;
  const href = hasCaseStudy(project) ? `/graphic-work/${project.slug}` : project.link || '#';

  return (
    <article>
      <Link
        href={href}
        aria-label={`View ${project.name}`}
        className="group block rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* Same frame for every card; artwork fills it like your reference */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl bg-surface-2">
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />

          {count > 1 && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              <Images size={12} aria-hidden />
              {count} designs
            </span>
          )}
        </div>

  <h3 className="mt-3 line-clamp-1 font-display text-base font-bold transition-colors group-hover:text-accent sm:text-lg">
  {project.graphicType ?? project.name}
</h3>
<p className="mt-1 line-clamp-2 text-xs text-muted sm:text-sm">{project.description}</p>
        <p className="mt-2 font-mono-tech text-xs text-muted">
          {project.name} · {project.year}
        </p>
      </Link>
    </article>
  );
}