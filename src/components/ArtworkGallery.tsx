'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Artwork } from '@/lib/data';

export default function ArtworkGallery({
  artworks,
  layout = 'masonry',
}: {
  artworks: Artwork[];
  layout?: 'masonry' | 'grid';
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const total = artworks.length;

  const openAt = (i: number) => {
    setCurrent(i);
    document.body.style.overflow = 'hidden';
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();
  const step = (d: number) => setCurrent(i => (i + d + total) % total);
  const art = artworks[current];

  const thumb =
    'group relative block w-full overflow-hidden rounded-xl border border-border bg-surface-2 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent';

  return (
    <>
      {layout === 'masonry' ? (
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3 [&>*]:mb-4">
          {artworks.map((a, i) => (
            <button
              key={a.src}
              type="button"
              onClick={() => openAt(i)}
              aria-label={`View larger: ${a.alt}`}
              className={`${thumb} break-inside-avoid`}
            >
              <Image
                src={a.src}
                alt={a.alt}
                width={a.width}
                height={a.height}
                sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {artworks.map((a, i) => {
            // with an odd count, the last image spans both columns so no gap is left
            const last = total % 2 === 1 && i === total - 1;

            return (
              <button
                key={a.src}
                type="button"
                onClick={() => openAt(i)}
                aria-label={`View larger: ${a.alt}`}
                className={`${thumb} ${
                  last ? 'aspect-[16/10] sm:col-span-2 sm:aspect-[21/9]' : 'aspect-[16/10]'
                }`}
              >
                <Image
                  src={a.src}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
            );
          })}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        onClose={() => (document.body.style.overflow = '')}
        onClick={e => e.target === dialogRef.current && close()}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
        className="m-0 h-screen max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/90"
      >
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4">
          <Image
            key={art.src}
            src={art.src}
            alt={art.alt}
            width={art.width}
            height={art.height}
            sizes="100vw"
            className="h-auto max-h-[82vh] w-auto max-w-full rounded-lg object-contain"
          />
          <p className="text-sm text-white/80" aria-live="polite">
            {current + 1} / {total}
            {art.caption ? ` · ${art.caption}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={close}
          aria-label="Close viewer"
          className="absolute right-4 top-4 rounded-full bg-neutral-200/95 p-2 text-neutral-900 hover:bg-white"
        >
          <X size={20} aria-hidden />
        </button>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute left-0 top-1/2 flex h-24 w-9 -translate-y-1/2 items-center justify-center rounded-r-3xl bg-neutral-200/95 text-neutral-900 hover:bg-white"
            >
              <ChevronLeft size={22} strokeWidth={2.5} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute right-0 top-1/2 flex h-24 w-9 -translate-y-1/2 items-center justify-center rounded-l-3xl bg-neutral-200/95 text-neutral-900 hover:bg-white"
            >
              <ChevronRight size={22} strokeWidth={2.5} aria-hidden />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}