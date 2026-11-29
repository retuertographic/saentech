"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronIcon } from "./icons";

const INTERVAL = 5000;

type HeroSliderProps = { slides: string[]; variant?: "home" | "catalog" };

export function HeroSlider({ slides: heroSlides, variant = "home" }: HeroSliderProps) {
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
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes="(max-width: 767px) 92vw, 515px"
              priority={i === 0}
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
