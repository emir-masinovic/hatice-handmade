# Loomora Craftt

A static Astro lookbook of Hatice’s handcrafted bags and garments. Piece names are provisional.

## Run locally

Use Node.js 24.22.3 (see `.node-version`) and npm. In the repository root:

```sh
npm ci
npm run dev
```

Open the local address printed by Astro, normally [localhost:4321](http://localhost:4321/). Stop with Ctrl+C.

- `npm run typecheck` generates Astro types and checks TypeScript files. It does not type-check .astro templates.
- `npm run build` creates the static site in `dist/`.
- `npm run preview` serves the last build locally. Rebuild after edits.
- Cloudflare Pages uses `npm run build` and output directory `dist`. No server adapter or account is needed for local work.

## Edit the site

Edit [src/data](src/data) with double quotes and no trailing commas. Keep field names unchanged.

- **site.json** controls navigation, contact details, the canonical `url` and the footer. Restart Astro after changing the URL. Set `showFooter` to show or hide the copyright and optional `previewNote`.
- Choose `heirloom` (current), `selvedge` or `lattice` with `logoVariant`. Only the selected SVG from [src/assets/logos](src/assets/logos) appears in the HTML. Its lettering is part of the artwork.
- Enter `instagram` without @. The navbar uses `site.json` → `instagramLabel`. The Contact page uses its own labels in **contact.json**. Leave `email` empty to display the non-clickable placeholder.
- **collections.json** lists pieces in display order. Keep a unique, stable lowercase `id`, a `name`, a boolean `featured`, one `primary` photo and an ordered `supporting` array (possibly empty). Omit `material` and `detail` when unknown. Set `featured` to `true` for Selected pieces.
- **home.json** sets the carousel order with a nonempty list of unique collection filenames. **about.json** supplies the photo for About and the Home introduction. Use a collection filename or a separate ImageKit photo object with `src`, `width`, `height` and `alt` in `image`.

Upload each photo to the existing ImageKit account under `collections/<piece-id>/`. In collections.json enter its unique filename as part of the full public `src` URL, original pixel `width` and `height`, descriptive `alt` and a short `view` label. Omit query parameters. The site generates responsive variants. Keep reference photographs outside the site source and Git. Branding SVGs stay local.

**Locally**, save the JSON, check the dev preview, then run both checks above. **On GitHub**, open the JSON file, choose Edit, review the diff and propose the change on a branch. Review the Pages preview once connected. Get Emir’s approval for publishing.

**Before publishing**, review all four built pages, run `git diff --check` and inspect the staged changes with `git diff --cached` and `git diff --cached --check`. Keep photographs, `media-workspace/`, secrets and generated files out of Git. Keep `noindex` set to `true` until Emir explicitly approves indexing. The public robots.txt allows crawlers to read this directive.
