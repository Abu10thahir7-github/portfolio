"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ImageCarousel({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(images.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const multiple = images.length > 1;

  const tab =
    "absolute top-1/2 hidden h-24 w-9 -translate-y-1/2 items-center justify-center " +
    " bg-[#0a0a0a] text-accent shadow-md transition " +
    "hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent " +
    "disabled:pointer-events-none disabled:opacity-0 sm:flex";

  return (
    <div
      className="mx-auto mt-8  w-full max-w-4xl"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${alt} images`}
    >
      {/* Arrows sit in this wrapper so they center on the image, not on the dots */}
      <div className="relative">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl border border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="relative aspect-video w-full shrink-0 snap-center bg-surface"
              aria-label={`Image ${i + 1} of ${images.length}`}
            >
              <Image
                src={src}
                alt={`${alt} — image ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        {multiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Previous image"
              className={`${tab} left-0 rounded-r-3xl`}
            >
              <ChevronLeft size={22} strokeWidth={2.5} aria-hidden />
            </button>

            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === images.length - 1}
              aria-label="Next image"
              className={`${tab} right-0 rounded-l-3xl`}
            >
              <ChevronRight size={22} strokeWidth={2.5} aria-hidden />
            </button>
          </>
        )}
      </div>

      {multiple && (
        <div className="mt-4 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to image ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-accent" : "w-2 bg-border hover:bg-muted"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}