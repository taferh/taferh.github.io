# taferh.github.io

Personal site of Hakim Tafer: https://taferh.github.io

Built with Next.js on the [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio)
template by Once UI (CC BY-NC 4.0; see LICENSE), exported as static files for GitHub Pages.

## Run and build

    npm ci
    npm run dev      # live preview at http://localhost:3000
    npm run build    # static site in out/

Every push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).

## Where things are

- Text: `src/resources/content.tsx`
- Look (colours, fonts, background): `src/resources/once-ui.config.ts`
- The RNA arc motif: `src/resources/motif.ts`
- Posts: `src/app/blog/posts/*.mdx`; projects: `src/app/work/projects/*.mdx`
- Link preview images are made at build time: `src/app/og/[image]/route.tsx`
