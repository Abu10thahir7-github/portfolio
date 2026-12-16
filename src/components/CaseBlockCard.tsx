import type { CSSProperties } from 'react';
import Image from 'next/image';
import type { CaseBlock } from '@/lib/data';

// "**bold** normal" -> <strong>bold</strong> normal
const renderRich = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-foreground">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );

// Picks dark or light text so a hex label stays readable on any swatch
const textOn = (hex: string) => {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? '#0b0f14' : '#ffffff';
};

const googleFontUrl = (name: string, weight?: number) =>
  `https://fonts.googleapis.com/css2?family=${name.trim().replace(/\s+/g, '+')}${
    weight ? `:wght@${weight}` : ''
  }&display=swap`;

const isWide = (b: CaseBlock) => !!(b.images?.length || b.fonts?.length || b.colors?.length);

// A normal block left without a partner (before a wide block, or last) spans both columns
export const fullWidthFlags = (blocks: CaseBlock[]) => {
  const flags = blocks.map(isWide);
  let run = 0;

  blocks.forEach((b, i) => {
    if (isWide(b)) {
      if (run % 2 === 1) flags[i - 1] = true;
      run = 0;
    } else {
      run++;
    }
  });

  if (run % 2 === 1) flags[blocks.length - 1] = true;
  return flags;
};

export function CaseBlockCard({
  block,
  name,
  full,
}: {
  block: CaseBlock;
  name: string;
  full: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-surface p-5 ${full ? 'sm:col-span-2' : ''}`}
    >
      <h3 className="font-semibold">{block.title}</h3>

      {block.text && (
        <p className="mt-2 text-sm leading-relaxed text-muted">{renderRich(block.text)}</p>
      )}

      {block.list?.length ? (
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
          {block.list.map(item => (
            <li key={item}>{renderRich(item)}</li>
          ))}
        </ul>
      ) : null}

      {block.colors?.length ? (
        <ul
          aria-label="Color palette"
          style={{ '--cols': block.colors.length } as CSSProperties}
          className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl border border-border sm:grid-cols-3 xl:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
        >
          {block.colors.map(c => (
            <li
              key={c.hex}
              className="flex h-36 min-w-0 flex-col justify-end gap-1 p-4 leading-tight ring-1 ring-inset ring-white/5"
              style={{ backgroundColor: c.hex, color: textOn(c.hex) }}
            >
              <span className="font-mono-tech text-[13px] uppercase tracking-wide">{c.hex}</span>
              <span className="truncate text-[13px] font-medium">{c.name}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {block.fonts?.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {block.fonts.map(f => (
            <div
              key={f.name}
              className="flex flex-col items-center justify-center rounded-xl bg-[#f4f1ee] px-6 py-8 text-center text-black"
            >
              <link rel="stylesheet" href={googleFontUrl(f.name, f.weight)} precedence="default" />
              <span
                className="text-4xl"
                style={{ fontFamily: `"${f.name}", sans-serif`, fontWeight: f.weight ?? 400 }}
              >
                {f.name}
              </span>
              <span className="mt-2 text-xs text-neutral-600">{f.usage}</span>
            </div>
          ))}
        </div>
      ) : null}

      {block.images?.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {block.images.map((src, i) => {
            const last = block.images!.length % 2 === 1 && i === block.images!.length - 1;
            return (
              <div
                key={src}
                className={`relative overflow-hidden rounded-xl border border-border bg-surface-2 ${
                  last ? 'aspect-[16/10] sm:col-span-2 sm:aspect-[21/9]' : 'aspect-[16/10]'
                }`}
              >
                <Image
                  src={src}
                  alt={`${name} — ${block.title} ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}