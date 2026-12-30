import type { CSSProperties } from 'react';
import { ArrowRight, Code2, Heart, Star, Zap } from 'lucide-react';
import { BehanceIcon } from './BrandIcons';
import { GithubIcon, InstagramIcon, LinkedinIcon, PinterestIcon, YoutubeIcon } from './SocialIcons';
import { site } from '@/lib/data';

const platforms = [
  { name: 'Behance', text: 'Project Showcases & Case Studies', href: site.social.behance, Icon: BehanceIcon, color: '#0057ff', tile: '#0057ff', orbit: 'left-[6%] top-[14%] -rotate-12' },
  { name: 'LinkedIn', text: 'Professional Network & Experience', href: site.social.linkedin, Icon: LinkedinIcon, color: '#0a66c2', tile: '#0a66c2', orbit: 'left-[22%] top-[8%] rotate-6' },
  { name: 'Pinterest', text: 'Design Ideas & Inspiration', href: site.social.pinterest, Icon: PinterestIcon, color: '#e60023', tile: '#e60023', orbit: 'left-[66%] top-[6%] rotate-6' },
  { name: 'Instagram', text: 'Behind the Scenes & Updates', href: site.social.instagram, Icon: InstagramIcon, color: '#d6249f', tile: 'linear-gradient(45deg,#f9a825,#d6249f 55%,#6a35d9)', orbit: 'left-[81%] top-[34%] rotate-12' },
  { name: 'YouTube', text: 'Tutorials & Creative Content', href: site.social.youtube, Icon: YoutubeIcon, color: '#ff0b1b', tile: '#e50914', orbit: 'left-[32%] top-[72%] -rotate-6' },
  { name: 'GitHub', text: 'Code & Open Source Projects', href: site.social.github, Icon: GithubIcon, color: '#c9d1d9', tile: '#171a1d', orbit: 'left-[73%] top-[62%] rotate-6' },
];

const tags = [
  { label: 'Designs', Icon: Zap, className: 'text-yellow-400' },
  { label: 'Projects', Icon: Code2, className: 'text-accent' },
  { label: 'Ideas', Icon: Heart, className: 'text-accent' },
  { label: 'More…', Icon: Star, className: 'text-yellow-400' },
];

export default function Platforms() {
  return (
    <section id="platforms" aria-labelledby="platforms-title" className="relative overflow-hidden px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-3 rounded-full border border-accent/30 bg-accent/5 px-4 py-2 text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" /> My Presence
            </p>
            <h2 id="platforms-title" className="font-display mt-6 text-4xl font-bold leading-tight sm:text-5xl">
              Find Me<br />Across <span className="text-accent">Platforms</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Explore my work, follow for updates, and see more of my creative journey across different platforms.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {tags.map(({ label, Icon, className }) => (
                <li key={label} className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm">
                  <Icon className={`h-4 w-4 ${className}`} /> {label}
                </li>
              ))}
            </ul>
          </div>

          <div aria-hidden="true" className="relative mx-auto aspect-[5/4] w-full max-w-md">
            <div className="absolute inset-[12%] rounded-full bg-accent/15 blur-3xl" />
            <div className="font-display absolute left-1/2 top-1/2 flex h-[46%] w-[37%] -translate-x-1/2 -translate-y-1/2 -rotate-6 items-center justify-center rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#242a26] to-[#090b09] text-7xl font-bold shadow-2xl">
              A
            </div>
            <div className="absolute left-[2%] top-[30%] h-[42%] w-[96%] -rotate-12 rounded-[50%] border-2 border-accent/60 border-t-accent/10 shadow-[0_8px_24px_-8px_var(--accent)]" />
            {platforms.map(({ name, Icon, tile, orbit }) => (
              <span key={name} style={{ background: tile }} className={`absolute flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 text-white shadow-xl ${orbit}`}>
                <Icon className="h-8 w-8" />
              </span>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {platforms.map(({ name, text, href, Icon, color, tile }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ '--brand': color } as CSSProperties}
                className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-white/10 bg-surface px-3 py-6 text-center transition hover:-translate-y-1 hover:border-[var(--brand)] focus-visible:outline-2 focus-visible:outline-[var(--brand)] motion-reduce:transform-none"
              >
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--brand)] to-transparent opacity-20 transition-opacity group-hover:opacity-40" />
                <span style={{ background: tile }} className="flex h-12 w-12 items-center justify-center rounded-xl text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="mt-4 font-semibold">{name}</span>
                <span className="mt-2 text-xs leading-relaxed text-muted">{text}</span>
                <span className="absolute top-2 right-2 mt-auto ">
                  <ArrowRight className="h-7 w-7 -rotate-45 rounded-full border border-white/30 p-1.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-12 -rotate-6 text-right text-4xl text-accent [font-family:Caveat,cursive]">Let’s Connect!</p>
      </div>
    </section>
  );
}