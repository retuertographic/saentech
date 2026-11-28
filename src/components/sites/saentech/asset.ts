// Prefix public asset paths with the deployment base path (e.g. "/saentech" on GitHub Pages).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}
