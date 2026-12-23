// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages configuration:
// - Deployed under https://rehanchen.github.io/rehanchen-astro/
// - If moved to the root repository (rehanchen.github.io) or a custom domain later,
//   simply change `base` to '/' (or remove `base`).
export default defineConfig({
  site: 'https://rehanchen.github.io',
  base: '/rehanchen-astro',
  devToolbar: {
    enabled: false,
  },
});
