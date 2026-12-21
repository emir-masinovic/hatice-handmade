# Hatice Handmade

A static Astro lookbook. The sample photographs are AI-generated and the garment descriptions are illustrative.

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

- **site.json** holds the brand, navigation labels and shared settings. Enter the public email in `email`, the Instagram username without @ in `instagram`, and the full public origin in `url`. Empty contacts show pending labels. The site uses `CF_PAGES_URL` when the origin is blank and available from Pages. Restart Astro after changing the origin.
- **home.json**, **about.json** and **contact.json** contain page copy. The About photograph also appears on Home. The Contact photograph also appears on About.
- **collections.json** contains lookbook copy and the ordered `pieces` list. Duplicate a whole piece, separate entries with commas and give the new piece a unique `id` using lowercase letters, digits and hyphens. Edit its name, material, detail and both photos. Keep at least one piece. Set `featured` to `true` for the Home gallery and selection. With none featured, only the first cover appears on Home.

For each photo, replace the entire image object with the public ImageKit original URL, its actual pixel dimensions and a short description. Example only:

```json
{
  "src": "https://ik.imagekit.io/haticehandmade/atelier/jacket.jpg",
  "width": 2400,
  "height": 1100,
  "alt": "Cream jacket with a woven rust band across the shoulders.",
  "focus": "77% 20%"
}
```

Use an untransformed URL without tokens. Width variants are automatic. Optional `focus` sets the crop position horizontally and vertically. Use a wide cover (about 2.2:1) with the subject on the right and a portrait (about 4:5) for the details. ImageKit is the sole source of photos in development and production. Upload to the haticehandmade account first. Samples live under https://ik.imagekit.io/haticehandmade/samples/. Never add local photo copies or fallbacks. Keep branding SVGs local.

**Locally**, save the JSON, check the dev preview, then run both checks above. **On GitHub**, open the JSON file, choose Edit, review the diff and propose the change on a branch. Review the Pages preview once connected. Get Emir’s approval for publishing.

**Before launch**, replace sample material, verify contacts and the site URL, and clear `previewNote` to an empty string in site.json. This removes the visible disclosure and the preview’s `noindex` directive. Rebuild and review all four pages.
