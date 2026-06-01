# MolaMola Landing Page

Public-facing website for MolaMola Industries, an event ticketing platform for
nerd conventions. Used primarily for Stripe account verification.

Built with [Vite](https://vitejs.dev/) -- minimal JS, static output.

## Development

```bash
npm run dev
```

Starts the Vite dev server with hot reload at `http://localhost:5173`.

## Build

```bash
npm run build
```

Outputs a static site to `dist/`. This is a pure static site -- no SSR, no
dependencies at runtime.

### Preview

```bash
npm run preview
```

Serves the built `dist/` folder locally so you can verify the production build
before deploying. Opens at `http://localhost:4173`.

## Deployment

### Recommended: Cloudflare Pages

Cloudflare Pages auto-builds and deploys from the git repo on every push to
`main`. It handles the monorepo subdirectory (`landing-page/`) without extra
tooling.

**Setup (one time):**

1. Create a GitHub repository for the MolaMola workspace if you haven't
   already, and push the repo.
2. In the Cloudflare Dashboard, go to **Workers & Pages > Pages > Create a
   Page > Connect to Git**.
3. Select the MolaMola repository.
4. Set build configuration:
   - **Root directory (advanced):** `landing-page/`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Deploy.

On every subsequent `git push` to `main`, Cloudflare Pages will rebuild and
deploy automatically.

### Alternative: GitHub Pages

If you prefer GitHub Pages:

1. Add a GitHub Actions workflow at `.github/workflows/deploy.yml` that:
   - Checks out the repo
   - Runs `npm ci` and `npm run build` in `landing-page/`
   - Uploads `landing-page/dist` to the `gh-pages` branch
   - Deploys via `actions/deploy-pages`
2. Enable GitHub Pages in the repo settings, source: "GitHub Actions".

This requires more setup but stays entirely within GitHub.

## Public URL

**TBD** -- will be filled in after first deploy.

- Cloudflare Pages: `https://<project>.pages.dev`
- Or custom domain (once purchased): `https://molamola.io`

## Tech Stack

- [Vite](https://vitejs.dev/) -- build tool, dev server
- Vanilla HTML/CSS/JS -- no framework
