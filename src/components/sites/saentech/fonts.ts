import localFont from "next/font/local";

// Source fonts from https://www.saentech.com/ (weights mirror its @font-face rules)
export const cyGrotesk = localFont({
  src: [
    { path: "./fonts/CyGrotesk-GrandRegular.ttf", weight: "400" },
    { path: "./fonts/CyGrotesk-GrandMedium.ttf", weight: "600" },
    { path: "./fonts/CyGrotesk-GrandHeavy.ttf", weight: "900" },
  ],
  variable: "--st-font-display",
  display: "swap",
});

export const openSauce = localFont({
  src: [
    { path: "./fonts/OpenSauceOne-Light.ttf", weight: "300" },
    { path: "./fonts/OpenSauceOne-Regular.ttf", weight: "400" },
    { path: "./fonts/OpenSauceOne-SemiBold.ttf", weight: "600" },
    { path: "./fonts/OpenSauceOne-Bold.ttf", weight: "700" },
    { path: "./fonts/OpenSauceOne-Black.ttf", weight: "900" },
  ],
  variable: "--st-font-body",
  display: "swap",
});

export const montserratAlternates = localFont({
  src: [{ path: "./fonts/MontserratAlternates-Black.woff2", weight: "900" }],
  variable: "--st-font-numbers",
  display: "swap",
});

// Subset of the ElementsKit icon font used by Saentech PRO (cogwheel, presentation, lock, laptop)
export const ekitIcons = localFont({
  src: [{ path: "./fonts/ekiticons-subset.woff2", weight: "400" }],
  variable: "--st-font-icons",
  display: "block",
});

export const telegraf = localFont({
  src: [
    { path: "./fonts/PPTelegraf-Ultralight.ttf", weight: "300" },
    { path: "./fonts/PPTelegraf-Regular.ttf", weight: "400" },
    { path: "./fonts/PPTelegraf-Ultrabold.ttf", weight: "900" },
  ],
  variable: "--st-font-lead",
  display: "swap",
});
