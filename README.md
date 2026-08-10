# ganesha-site

The website and documentation for **[Ganesha](https://github.com/JonathanAriass/Ganesha)** —
a fast, modern, cross-platform database client for PostgreSQL, MySQL, MariaDB and MongoDB.

🌐 Live at **[ganesha.jonyarias.com](https://ganesha.jonyarias.com)**

Built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build). The
landing page and docs live in `src/content/docs/`; every push to `main` builds and deploys
to GitHub Pages via `.github/workflows/deploy.yml`.

## Develop

Requires Node 22+.

```sh
npm install
npm run dev      # local dev server at localhost:4321
npm run build    # production build to ./dist/
npm run preview  # preview the production build
```

## Structure

```
src/content/docs/
├── index.mdx            # landing page (splash)
├── getting-started.md
├── connecting.md
├── querying.md
├── results-editing.md
├── ai-assistant.md
└── keyboard-shortcuts.md
src/assets/              # logo + hero image
public/CNAME             # custom domain (ganesha.jonyarias.com)
```
