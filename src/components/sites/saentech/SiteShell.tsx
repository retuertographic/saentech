import type { ReactNode } from "react";
import { asset } from "./asset";
import { cyGrotesk, ekitIcons, montserratAlternates, openSauce, telegraf } from "./fonts";
import { Footer } from "./Footer";
import "./saentech.css";

/** Shared page wrapper: scoped fonts/tokens plus the site footer. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div
      className={`st-root ${cyGrotesk.variable} ${openSauce.variable} ${telegraf.variable} ${montserratAlternates.variable} ${ekitIcons.variable}`}
      style={{ ["--st-icon-bg" as string]: `url("${asset("/sites/saentech/icons/icono-fondo.webp")}")` }}
    >
      <main>{children}</main>
      <Footer />
    </div>
  );
}
