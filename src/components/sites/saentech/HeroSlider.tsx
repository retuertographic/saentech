"use client";

import { useCallback, useEffect, useState } from "react";
import { preload } from "react-dom";
import { ChevronIcon } from "./icons";

const INTERVAL = 5000;
const SIZES = "(max-width: 767px) calc(100vw - 40px), (max-width: 1280px) 46vw, 515px";

/** Every banner is published at 520/720/1040px (`name-520.webp`, `name-720.webp`, `name.webp`). */
function srcSetFor(src: string): string {
  const base = src.replace(/\.webp$/, "");
  return `${base}-520.webp 520w, ${base}-720.webp 720w, ${src} 1040w`;
}

type HeroSliderProps = { slides: string[]; variant?: "home" | "catalog" };

export function HeroSlider({ slides: heroSlides, variant = "home" }: HeroSliderProps) {
  // Preload the first banner (the page's LCP image) with the same responsive candidates.
  preload(heroSlides[0], { as: "image", imageSrcSet: srcSetFor(heroSlides[0]), imageSizes: SIZES, fetchPriority: "high" });

  const count = heroSlides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only slides that have been (or are about to be) shown are mounted, so the page doesn't
  // download every banner up front. The next slide is preloaded so the fade never shows a gap.
  const [seen, setSeen] = useState(() => new Set([0, 1 % count]));

  const goTo = useCallback(
    (i: number) => {
      setIndex(i);
      setSeen((prev) => (prev.has(i) && prev.has((i + 1) % count) ? prev : new Set([...prev, i, (i + 1) % count])));
    },
    [count],
  );
  const next = useCallback(() => goTo((index + 1) % count), [goTo, index, count]);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(next, INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, next]);

  return (
    <div
      className={`st-slider st-slider--${variant}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="st-slider__frame">
        {heroSlides.map((src, i) =>
          seen.has(i) ? (
            // A plain <img> with srcset: next/image can't generate responsive variants in a static export.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              srcSet={srcSetFor(src)}
              sizes={SIZES}
              alt=""
              width={1040}
              height={1040}
              decoding="async"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className={`st-slider__img${i === index ? " is-active" : ""}`}
            />
          ) : null,
        )}
        <div className="st-slider__dots" role="tablist" aria-label="Diapositivas">
          {heroSlides.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Diapositiva ${i + 1}`}
              className={i === index ? "is-active" : ""}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
      <button type="button" className="st-slider__next" aria-label="Siguiente" onClick={next}>
        <ChevronIcon />
      </button>
    </div>
  );
}
