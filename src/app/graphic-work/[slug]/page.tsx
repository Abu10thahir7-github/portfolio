import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import ArtworkGallery from '@/components/ArtworkGallery';
import GraphicCard from '@/components/GraphicCard';
import { BehanceIcon } from '@/components/BrandIcons';
import { CaseBlockCard, fullWidthFlags } from '@/components/CaseBlockCard';
import { isGraphic, projects, type CaseSectionKey } from '@/lib/data';

type Props = { params: Promise<{ slug: string }> };

// The story that sits below the artwork
const STORY: { key: CaseSectionKey; label: string; title: string }[] = [
  { key: 'gIntro', label: 'Introduction', title: 'About the project' },
  { key: 'gObjectives', label: 'Objectives', title: 'Design objectives' },
  { key: 'gDirection', label: 'Direction', title: 'Creative direction' },
  { key: 'gInspiration', label: 'Inspiration', title: 'Design inspiration' },
  { key: 'gProcess', label: 'Process', title: 'Design process' },
  { key: 'gStyle', label: 'Style', title: 'Typography & color palette' },
  { key: 'gComposition', label: 'Composition', title: 'Visual composition' },
  { key: 'gOutcome', label: 'Outcome', title: 'Design outcome' },
];

const graphicProjects = projects.filter(isGraphic);

export function generateStaticParams() {
  return graphicProjects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = graphicProjects.find(p => p.slug === slug);
  if (!project) return {};

  const title = `${project.name} — Design Collection`;
  return {
    title,
    description: project.description,
    openGraph: { title, description: project.description, images: [project.image] },
  };
}

export default async function GraphicWorkPage({ params }: Props) {
  const { slug } = await params;
  const project = graphicProjects.find(p => p.slug === slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const artworks = project.artworks ?? [];
  const designBlocks = cs?.sections?.gDesigns ?? [];
  const story = STORY.filter(s => cs?.sections?.[s.key]?.length);
  const more = graphicProjects.filter(p => p.slug !== slug).slice(0, 3);

  const meta = [
    { label: 'Role', value: cs?.role },
    { label: 'Year', value: project.year },
    { label: 'Duration', value: cs?.duration },
    { label: 'Tools', value: cs?.tools?.length ? cs.tools.join(', ') : undefined },
    { label: 'Designs', value: artworks.length ? String(artworks.length) : undefined },
  ].filter(m => m.value);

  const actions = [
    { href: project.behance, icon: <BehanceIcon className="h-4 w-4" />, label: 'View on Behance' },
    { href: project.link, icon: <ExternalLink size={14} aria-hidden />, label: 'Live link' },
  ].filter(a => a.href);

  const jump = [
    ...(artworks.length ? [{ id: 'gDesigns', label: 'Designs' }] : []),
    ...story.map(s => ({ id: s.key, label: s.label })),
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <main>   <Link
                href="/#portfolio"
                className="inline-flex items-center gap-2 text-sm text-white hover:text-foreground sticky top-4 rounded-xl  backdrop-blur-sm  bg-accent-dim/50 hover:bg-accent-dim px-4 py-2 transition-colors z-10"
              >
                <ArrowLeft className="text-accent" size={16} aria-hidden /> Back to portfolio
              </Link>
          {/* Hero */}
          <header className="relative overflow-hidden border-b border-border px-6 pb-10 pt-8 sm:px-10">

            <div className="relative">


              {project.graphicType && (
                <p className="mt-8">
                  <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                    {project.graphicType}
                  </span>
                </p>
              )}

              <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold sm:text-4xl">
                {project.name}
              </h1>
              <p className="mt-3 max-w-2xl text-muted">{project.description}</p>

              {meta.length > 0 && (
                <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-6">
                  {meta.map(m => (
                    <div key={m.label}>
                      <dt className="font-mono-tech text-xs text-muted">{m.label}</dt>
                      <dd className="mt-1 text-sm font-medium">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {actions.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {actions.map(a => (
                    <a
                      key={a.label}
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                    >
                      {a.icon}
                      {a.label}
                      <ArrowUpRight size={14} aria-hidden />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </header>

          {/* Jump links */}
          {jump.length > 1 && (
            <nav
              aria-label="Page sections"
              className="my-5 flex gap-2 overflow-auto rounded-full border border-border bg-surface p-1.5"
            >
              {jump.map(j => (
                <a
                  key={j.id}
                  href={`#${j.id}`}
                  className="text-nowrap rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
                >
                  {j.label}
                </a>
              ))}
            </nav>
          )}

          {/* The work comes first */}
          {(artworks.length > 0 || designBlocks.length > 0) && (
            <section id="gDesigns" className="scroll-mt-24 px-6 py-5 sm:px-10">
              <div className="mb-6 flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl font-bold sm:text-3xl">Final designs</h2>
                {artworks.length > 0 && (
                  <p className="font-mono-tech text-xs text-muted">Click any design to enlarge</p>
                )}
              </div>

              {artworks.length > 0 && (
                <div className={artworks.length === 1 ? 'mx-auto max-w-xl' : ''}>
                  <ArtworkGallery artworks={artworks} />
                </div>
              )}

              {designBlocks.length > 0 && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {designBlocks.map((block, i) => (
                    <CaseBlockCard
                      key={block.title}
                      block={block}
                      name={project.name}
                      full={fullWidthFlags(designBlocks)[i]}
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {/* The story behind it: label on the left, content on the right */}
          {story.map(s => {
            const blocks = cs!.sections[s.key]!;
            const flags = fullWidthFlags(blocks);

            return (
              <section
                key={s.key}
                id={s.key}
                className="grid scroll-mt-24 gap-6 border-t border-border px-6 py-12 sm:px-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10"
              >
                <div className="lg:sticky lg:top-8 lg:self-start">
                  <p className="font-mono-tech text-sm text-accent">{s.label}</p>
                  <h2 className="mt-2 font-display text-xl font-bold">{s.title}</h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {blocks.map((block, i) => (
                    <CaseBlockCard
                      key={block.title}
                      block={block}
                      name={project.name}
                      full={flags[i]}
                    />
                  ))}
                </div>
              </section>
            );
          })}
   {/* More collections */}
          {more.length > 0 && (
            <section className="border-t border-border px-6 py-12 sm:px-10">
              <h2 className="mb-6 font-display text-2xl font-bold">
                More graphic <span className="text-accent">work</span>
              </h2>
              <div className="grid grid-cols-2 gap-x-2 gap-y-6 lg:grid-cols-3">
                {more.map(p => (
                  <GraphicCard key={p.slug} project={p} />
                ))}
              </div>
            </section>
          )}
          {/* Call to action */}
          <section className="border-t border-border px-6 py-12 sm:px-10">
            <div className="rounded-2xl border border-border bg-surface p-8 text-center">
              <h2 className="font-display text-2xl font-bold">
                Need a design like <span className="text-accent">this?</span>
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                Posters, social media creatives and branding. Tell me what you need and I'll get
                back to you.
              </p>
              <Link
                href="/#contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
              >
                Start a project <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </section>


        </main>
      </div>
    </div>
  );
}