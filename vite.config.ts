import { Features } from 'lightningcss';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {
  getComponentChunkLinks,
  getFontLinks,
  getIconLinks,
  getMetaTagsAndIconLinks,
} from '@porsche-design-system/components-react/partials';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';

const porscheDesignSystemPartials = (): Plugin => ({
  name: 'mercurius-pds-head-partials',
  transformIndexHtml(html) {
    const headPartials = [
      getFontLinks(),
      getIconLinks(),
      getComponentChunkLinks(),
      getMetaTagsAndIconLinks({ appTitle: 'Mercurius' }),
    ].join('');

    return html.replace('</head>', `${headPartials}</head>`);
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), porscheDesignSystemPartials()],
  css: {
    transformer: 'lightningcss',
    lightningcss: {
      // Avoid the light-dark() polyfill issue documented by PDS.
      exclude: Features.LightDark,
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
