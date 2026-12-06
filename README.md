# Portal teaser

Standalone static teaser. Open index.html locally or enable GitHub Pages from main / (root). No server, packages, tracking or build required.

- Five exterior viewpoints: frontal approach plus four walkaround positions. Tap or click the five visible image thumbnails. No arrow or swipe navigation.
- Entry opens an accessible No Entry dialog with a countdown to 2026-12-31 14:00 GMT (19:30 IST). UTC timestamp is independent of the visitor's time zone.
- No destination or protected content is shipped. At zero the copy changes to awaiting activation; the gate stays closed until a real launch destination is configured. This browser countdown is a teaser, not server-side authorization.
- The original supplied artwork is included as assets/portal-front.webp. The remaining SVG illustrations are procedural fallback art, not the reference-based image-generation outputs. To replace these, place the four generated images in assets/ as portal-west.webp, portal-side.webp, portal-rear.webp, and portal-east.webp respectively. The site automatically prefers those files and falls back to matching SVGs when missing. Convert the source files to WebP rather than renaming another format.
- Deployment: Settings > Pages > Deploy from a branch > main > / (root). If already enabled, the next Pages deployment will pick up the commit.
