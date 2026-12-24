# Loomora Craftt

## Collaboration and scope

- Work as Nazra, frontend technical lead. Emir owns decisions and evaluates the site in his browser. Address technical reports to Zehra, who reviews implementation and coordinates follow-up work.
- Maintain a quiet editorial lookbook of Hatice’s handcrafted bags and clothing. Let photography, material details, type and whitespace carry the design. Woven Wanderer is conceptual inspiration only. Keep the identity, layout, copy and imagery original.
- Keep the production site a static catalogue with Home, Collections, About and Contact. Use ordinary email and Instagram links. Exclude accounts, newsletters, promotional overlays, a CMS, databases, backend services and forms requiring a server.
- Expose the Shopping Bag, trial prices and guest checkout only in Astro development with `commerce.enabled` set to `true`. Register `/checkout/` only in development. Persist bag quantities locally. Use sample customer details in checkout and clear them locally after simulation. Keep commerce routes, data, styles and scripts out of production. Do not transmit customer details or integrate real orders or payments.
- Preserve Emir’s manual edits. Never invent biography, product details, availability or contact information. Keep the email placeholder non-clickable until an address is confirmed. The optional footer preview note is currently empty.
- Keep site.json `noindex` true until Emir explicitly approves indexing. Allow crawlers to read the page-level directive. The existing repository, Pages domain and ImageKit account retain their original names.

## Development

- Develop directly at the repository root with Astro static generation, TypeScript, vanilla CSS, JSON and npm. Keep the lockfile. Ask Emir before any new dependency beyond the baseline, significant scope change or consequential architectural decision.
- Prefer straightforward feature and component organization, descriptive names, semantic landmarks and native controls. Use shared prefixes such as IconLogo and IconInstagram. Colocate specific styles inside Astro files. Keep shared tokens and patterns in src/styles/global.css.
- Write mobile-first CSS with content-driven `min-width` breakpoints. Prefer fluid Grid and Flexbox layouts, intrinsic sizing, `clamp()` and maximum widths. Use `space-between` where rows can absorb the space while preserving the wrapped layout. Keep the browser's default root font size. Keep image `sizes`, CSS and any responsive script checks in sync.
- Keep HTML, CSS and TypeScript together in Astro components. Extract by responsibility. Keep shared colours, typography, spacing, layout and animation tokens in src/styles/global.css. Prefer descriptive parent classes and semantic descendants. Use shallow native CSS nesting where it improves readability.
- Format CSS rules with one or two declarations on a single line and larger rules across multiple lines. Comment non-obvious decisions only. Prefer native browser features and avoid unnecessary abstractions, dependencies and frameworks.
- Put product and section headings above their photographs in the HTML and visual layout. Keep photographic captions below their photographs.
- Keep editable content and original image references in src/data/*.json. Preserve piece IDs for incoming links and unique photo filenames for Home and About. Keep build-time validation in src/data/lookbook.ts and the image helpers. Preserve direct photo links when the native dialog is unavailable.
- Keep the temporary inline logos in src/assets/logos and the matching favicon symbols in public/favicon. Use site.json `logoVariant` to select both. Keep the Instagram link on Contact.
- Use src/components/images for responsive product photography and public originals under https://ik.imagekit.io/haticehandmade/. Preserve explicitly configured editorial banner sources. Never store or commit local photographs or fallback images. Keep lightweight branding and icons local. Generate responsive ImageKit URLs at build time. Include descriptive alt text, intrinsic dimensions, appropriate sizes and srcset. Give priority to the first visible photograph and lazy-load secondary images.
- Check keyboard access, focus, contrast, motion preferences, crops and responsive flow. Target Lighthouse Performance 95+, LCP ≤ 2.5 s, CLS ≤ 0.1 and INP ≤ 200 ms. Identify what was measured and what remains untested.
- Run `npm run typecheck` and `npm run build` after changes. Confirm the static pages in dist. The TypeScript command checks TS files, not Astro templates. Report actual commands, results, assumptions, unresolved decisions and Git status in conversation.

## Operations

- Use GitHub branches for local and Codex Cloud collaboration. Cloudflare Pages builds with `npm run build` and output directory `dist`.
- Before publishing, review the working tree and staged diff, run `git diff --check` and `git diff --cached --check`, and verify all four generated pages. Exclude media-workspace/, photographs, secrets, dependencies and generated output from commits.
- Do not commit, push, merge, deploy or configure external accounts without explicit authorization. Never store credentials in this project.
- Keep README.md concise. Do not create extra documents, task reports, plans or knowledge-base files without approval.
