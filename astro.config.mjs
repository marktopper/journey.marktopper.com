import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://journey.marktopper.com',
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
