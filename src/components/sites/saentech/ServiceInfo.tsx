"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "./icons";

type Props = { title: string; html: string; variant: "navy" | "gradient" };

/** "Más información" button that opens the service popup (Elementor popup on the source). */
export function ServiceInfo({ title, html, variant }: Props) {
  const [open, setOpen] = useState(false);
  const [root, setRoot] = useState<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="st-pill"
        onClick={(e) => {
          // Render the popup at the page root so following sections can't paint over it.
          setRoot(e.currentTarget.closest<HTMLElement>(".st-root"));
          setOpen(true);
        }}
      >
        Más información
      </button>
      {open &&
        root &&
        createPortal(
          <div className="st-popup" role="dialog" aria-modal="true" aria-label={title} onClick={() => setOpen(false)}>
            <div className={`st-popup__box st-popup__box--${variant}`} onClick={(e) => e.stopPropagation()}>
              <button ref={closeRef} type="button" className="st-popup__close" aria-label="Cerrar" onClick={() => setOpen(false)}>
                <CloseIcon />
              </button>
              <h2 className="st-popup__title">{title}</h2>
              <div className="st-popup__body" dangerouslySetInnerHTML={{ __html: html }} />
            </div>
          </div>,
          root,
        )}
    </>
  );
}
