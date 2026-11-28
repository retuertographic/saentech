"use client";

import { useEffect, useState } from "react";

const WORDS = ["Más de", "15 años", "de", "experiencia"];
const INTERVAL = 2500;

/** Letter-by-letter "swirl" headline shown on the robot's screen (Elementor animated headline). */
export function RotatingHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % WORDS.length), INTERVAL);
    return () => window.clearInterval(id);
  }, []);

  const word = WORDS[index];
  return (
    <p className="st-about__headline" aria-live="off">
      <span className="st-sr-only">{WORDS.join(" ")}</span>
      <span key={word} className="st-about__headline-word" aria-hidden="true">
        {[...word].map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 50}ms` }}>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </span>
    </p>
  );
}
