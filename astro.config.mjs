// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://houseofpura.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { layout: 'constrained', responsiveStyles: true },
  devToolbar: { enabled: false },
});
