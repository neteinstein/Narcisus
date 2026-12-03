# Narcisu's

Site of Narcisu's, a catering and decoration brand (activity currently paused), built with [Astro](https://astro.build).

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Structure

- `src/pages/index.astro`: the single page (hero, about, portfolio, contacts)
- `src/components/Carousel.astro`: one carousel per portfolio topic
- `src/data/portfolio.ts`: topics, their images and alt texts
- `src/assets/portfolio/<topic>/NN.jpg`: portfolio photos, optimised to WebP at build time

To add a photo, drop `NN.jpg` into a topic folder and add its alt text to the matching list in `src/data/portfolio.ts`.

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.
One-time setup: **Settings → Pages → Source: GitHub Actions**. The base path is taken from
`actions/configure-pages`, so it works on `<user>.github.io/<repo>/` and on a custom domain
(e.g. `www.narcisus.pt`, configured under Settings → Pages → Custom domain).
