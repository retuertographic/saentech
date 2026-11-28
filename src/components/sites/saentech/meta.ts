import type { Metadata } from "next";
import { asset } from "./asset";

/** Page metadata in the source site's "<Page> | Saentech Canarias - Saentech Canarias" format. */
export function pageMetadata(page: string, description: string): Metadata {
  return {
    title: `${page} | Saentech Canarias - Saentech Canarias`,
    description,
    icons: {
      icon: [
        { url: asset("/sites/saentech/img/cropped-favicon-saentech-32x32.png"), sizes: "32x32" },
        { url: asset("/sites/saentech/img/cropped-favicon-saentech-192x192.png"), sizes: "192x192" },
      ],
    },
  };
}
