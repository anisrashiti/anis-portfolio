# Anis Rashiti — Portfolio

Next.js App Router, TypeScript, locally hosted Archivo Black and Manrope fonts, and a static export.

## Development

Run `npm.cmd install`, then `npm.cmd run dev`.

## Validation

Run `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build`.

Contact email, project descriptions, and project URLs live in `data/portfolio.ts`. Empty project URLs display explicit coming-soon labels.

The homepage uses a near-black base, warm light typography, and restrained orange accents. Anis Rashiti is the main hero identity, with locally hosted Manrope Bold for the name and Archivo Black retained for the small AR mark. An orange line and subtle typography reveal introduce the page in approximately 1.25 seconds. There is no loading overlay or scroll lock. Keyboard or pointer input finishes the entrance immediately; direct section links and reduced-motion preferences skip it.

Projects form a typography-led accordion using the existing Base UI component. One project can be open at a time, with a charcoal expanded surface, orange interaction cue, descriptions, roles, and configured project links. The default state has no project images. Original photography remains in `public/images`.

Reduced motion disables typography entrances, transitions, and smooth scrolling. Navigation and the skip link support keyboard use.

Font licenses are in `public/fonts/ArchivoBlack-LICENSE.txt` and `public/fonts/Manrope-LICENSE.txt`.

Production output is `out/`, ready for static hosting. `npm.cmd run dev` provides the local preview; the exported production site can be served with any static file server.
