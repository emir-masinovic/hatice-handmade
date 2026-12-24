# Loomora Craftt

A static Astro lookbook of Hatice’s handcrafted bags and garments. Piece names are provisional.

Nazra is the frontend technical lead. Emir approves site decisions and publishing, and Zehra reviews implementation.

## Run locally

Use Node.js 24.22.3 (see `.node-version`) and npm. In the repository root:

```sh
npm ci
npm run dev
```

Open the local address printed by Astro, normally [localhost:4321](http://localhost:4321/). Stop with Ctrl+C.

- `npm run typecheck` runs Astro sync and the TypeScript compiler for `.ts` files. The Astro editor extension can provide `.astro` diagnostics. CLI template checks through `astro check` require `@astrojs/check`.
- `npm run build` creates the static site in `dist/`.
- `npm run preview` serves the last build locally. Rebuild after edits.
- Cloudflare Pages uses `npm run build` and output directory `dist`. No server adapter or account is needed for local work.

With `commerce.enabled` set to `true` in **site.json**, the dev server exposes the Shopping Bag and `/checkout/`. **commerce.json** contains trial prices in TRY minor units, keyed by piece ID. The bag stores quantities in the browser. Guest checkout uses sample details, displays a trial total excluding delivery charges and simulates payment locally. Production contains only the catalogue routes and assets.

## Edit the site

Edit [src/data](src/data) with double quotes and no trailing commas. Keep field names unchanged.

- **site.json** controls navigation, contact details, the canonical `url` and the footer. Restart Astro after changing the URL. Set `showFooter` to show or hide the copyright and optional `previewNote`.
- Choose `heirloom`, `selvedge` or `lattice` with `logoVariant`. The selection controls the inline navbar logo in [src/assets/logos](src/assets/logos) and the matching favicon in [public/favicon](public/favicon).
- Enter `instagram` without @ for the Contact page. Edit service labels in **contact.json**. Leave `email` empty to display the non-clickable placeholder.
- **collections.json** defines the pieces and the editorial banner. Keep a unique, stable lowercase `id`, a `name`, a `category` of `bags` or `clothing`, a boolean `featured`, one `primary` photo and an ordered `supporting` array. Collections groups bags before clothing. Home shows up to three featured pieces in JSON order. Omit `material` and `detail` when unknown.
- **home.json** sets the carousel order with a nonempty list of unique collection filenames. **about.json** supplies the photo for About and the Home introduction. Use a collection filename or a separate ImageKit photo object with `src`, `width`, `height` and `alt` in `image`.

Upload each photo to the existing ImageKit account under `collections/<piece-id>/`. In collections.json enter its unique filename as part of the full public `src` URL, original pixel `width` and `height`, descriptive `alt` and a short `view` label. Omit query parameters. The site generates responsive variants. Keep reference photographs outside the site source and Git. Branding SVGs stay local.

**Locally**, save the JSON, check the dev preview, then run both checks above. **On GitHub**, open the JSON file, choose Edit, review the diff and propose the change on a branch. Review the Pages preview once connected. Get Emir’s approval for publishing.

**Before publishing**, review all four built pages, run `git diff --check` and inspect the staged changes with `git diff --cached` and `git diff --cached --check`. Keep photographs, `media-workspace/`, secrets and generated files out of Git. Keep `noindex` set to `true` until Emir explicitly approves indexing. The public robots.txt allows crawlers to read this directive.
