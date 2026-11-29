import localFont from "next/font/local";

// Source fonts from https://www.saentech.com/, converted to WOFF2 and subset to Latin.
// Only the weights the site actually renders are included (CSS 500/600/700 requests fall back
// to the nearest face, exactly as on the source's @font-face rules).
export const cyGrotesk = localFont({
  src: [
    { path: "./fonts/CyGrotesk-GrandRegular.woff2", weight: "400" },
    { path: "./fonts/CyGrotesk-GrandHeavy.woff2", weight: "900" },
  ],
  variable: "--st-font-display",
  display: "swap",
});

export const openSauce = localFont({
  src: [
    { path: "./fonts/OpenSauceOne-Regular.woff2", weight: "400" },
    { path: "./fonts/OpenSauceOne-SemiBold.woff2", weight: "600" },
    { path: "./fonts/OpenSauceOne-Bold.woff2", weight: "700" },
    { path: "./fonts/OpenSauceOne-Black.woff2", weight: "900" },
  ],
  variable: "--st-font-body",
  display: "swap",
});

// Secondary fonts are not preloaded: they are only needed further down some pages.
export const telegraf = localFont({
  src: [
    { path: "./fonts/PPTelegraf-Regular.woff2", weight: "400" },
    { path: "./fonts/PPTelegraf-Ultrabold.woff2", weight: "900" },
  ],
  variable: "--st-font-lead",
  display: "swap",
  preload: false,
});

// Digits-only subset used for the "01."–"04." step numbers on Saentech PRO.
export const montserratAlternates = localFont({
  src: [{ path: "./fonts/MontserratAlternates-Black.woff2", weight: "900" }],
  variable: "--st-font-numbers",
  display: "swap",
  preload: false,
});

// Subset of the ElementsKit icon font used by Saentech PRO (cogwheel, presentation, lock, laptop, check).
export const ekitIcons = localFont({
  src: [{ path: "./fonts/ekiticons-subset.woff2", weight: "400" }],
  variable: "--st-font-icons",
  display: "block",
  preload: false,
});
