// The product's name and how it describes itself, in one place. To rename,
// change it here, redraw the wordmark outlines (src/web/Wordmark.tsx) and the
// favicon, then rebuild. index.html reads these at build time (vite.config.ts).

export const BRAND = {
  name: 'Zeroback',
  domain: 'manyarms.app',
  tagline: 'Everyone gets the ball',
  description: 'Free software that helps organizations find the work, mobilize their people on short notice and keep their records in one place.',
  contact: 'hello@vloora.com',
} as const;
