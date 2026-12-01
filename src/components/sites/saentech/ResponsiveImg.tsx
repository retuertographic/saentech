import type { ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "srcSet" | "src"> & {
  /** Full-size file, e.g. `/…/team/name.webp`. */
  src: string;
  /** Width of the full-size file. */
  width: number;
  /** Smaller published variants of the same file, saved as `name-<w>.webp`. */
  variants: number[];
  sizes: string;
  alt: string;
};

/**
 * <img> with a srcset built from pre-generated `name-<w>.webp` variants.
 * next/image can't create responsive variants in a static export, so the files are made at build time.
 */
export function ResponsiveImg({ src, width, variants, alt, ...rest }: Props) {
  const base = src.replace(/\.webp$/, "");
  const srcSet = [...variants.map((w) => `${base}-${w}.webp ${w}w`), `${src} ${width}w`].join(", ");
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} srcSet={srcSet} alt={alt} decoding="async" {...rest} />;
}
