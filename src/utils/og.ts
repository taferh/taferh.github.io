// Preview images (og:image) are made at build time by src/app/og/[image]/route.tsx,
// because GitHub Pages serves static files only. The key names one page:
// "home", "about", "work", "blog", "blog-<slug>" or "work-<slug>".
export function ogImage(key: string): string {
  return `/og/${key}.png`;
}
