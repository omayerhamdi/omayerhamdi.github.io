# Omayer Hamdi

Personal website of Omayer Hamdi, a WordPress and front-end developer building fast, accessible WordPress and Elementor websites for agencies and growing businesses.

**Live site:** https://omayerhamdi.github.io/omayerhamdi/

## Built with

- [Astro](https://astro.build) for a static, zero-JavaScript-by-default site
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Inter](https://rsms.me/inter/) typeface, self-hosted through Fontsource
- [Phosphor](https://phosphoricons.com) icons
- GitHub Actions and GitHub Pages for deployment

## Run it locally

```bash
npm install
npm run dev
```

The site opens at `http://localhost:4321/omayerhamdi/`.

```bash
npm run build     # build to ./dist
npm run preview   # preview the build
```

## Project structure

```text
src/
├── assets/projects/   Project images, optimised at build time
├── components/        Header, About, Experience, Projects, Footer, Spotlight
├── data/site.ts       All site copy: profile, about, experience, projects
├── layouts/Base.astro Page shell and meta tags
├── pages/index.astro  The single page, plus navigation and reveal scripts
└── styles/global.css  Tailwind import and theme
```

To update text, experience or projects, edit `src/data/site.ts`.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.
