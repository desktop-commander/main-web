import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

// Determine if we should use a base path
// Check for explicit BASE_PATH env var, or detect GitHub Pages deployment
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true' || process.env.BASE_PATH === '/main-web-astro';
const base = isGitHubPages ? '/main-web-astro/' : '/';

console.log(`Building with base path: ${base}`);

// Built scripts and styles get a 12 character content hash instead of Vite's 8.
// Why: builds reuse a file name whenever its content returns to an earlier state,
// and Cloudflare kept cached 404s for some 8 character names after the broken
// Pages build on 16 Sep 2026 (index.BR_dh4GY.js, the React bundle). With the
// longer hash, every URL is one that has never been served as a 404.
// Cloudflare caches asset 404s for 7 days (max-age=604800). Builds from
// different machines can hash the same source differently, so a later build can
// bring back names that were removed a few days earlier and may still be cached
// as 404s. If a deploy check finds a reused name, change the length again
// (10 -> 11 on 9 Nov 2026, 11 -> 12 on 23 Nov 2026: 46 names from the 13 Nov
// builds came back, for that reason; 12 -> 13 on 9 Dec 2026: a rebuild right after
// the Community stories deploy brought back 100 names that deploy had just dropped;
// 13 -> 14 on 10 Dec 2026: the 8-webshops rebuild brought back 3 names dropped that morning;
// 14 -> 15 on 18 Dec 2026: the nav and blog listing rebuild brought back 4 names dropped on 11 Dec).
// Client build: all JS and assets. Server build: only assetFileNames (that is
// where Astro emits the CSS); its chunk naming must stay Astro's own.
const HASHED = 'assets/[name].[hash:15]';
const assetNames = {
  name: 'dc-asset-names',
  hooks: {
    'astro:build:setup': ({ target, updateConfig }) => {
      const output = target === 'client'
        ? { entryFileNames: `${HASHED}.js`, chunkFileNames: `${HASHED}.js`, assetFileNames: `${HASHED}[extname]` }
        : { assetFileNames: `${HASHED}[extname]` };
      updateConfig({ build: { rollupOptions: { output } } });
    },
  },
};

// https://astro.build/config
export default defineConfig({
  // Site URL - important for canonical URLs and sitemaps
  site: 'https://desktopcommander.app',
  
  // Base path - use trailing slash for cleaner URLs
  base: base,
  
  // Astro pages source
  srcDir: './astro-src',
  publicDir: './public',
  
  // Output to docs folder for GitHub Pages
  outDir: './docs',
  
  integrations: [
    react(),
    tailwind({
      configFile: './tailwind.config.ts',
      applyBaseStyles: false,
    }),
    assetNames,
  ],
  
  output: 'static',

  // Retired pages (Oct 2026). Old URLs still get Google traffic, so send them
  // somewhere useful. The two test pages (/product/test/, /library/cta-test/)
  // were deleted without a redirect.
  redirects: {
    '/pricing2': '/pricing/',
    '/product/early-access': '/',
    '/welcome2': '/',
    // Review URL of the current /welcome/ page (2026-11-20 to 11-23), shared with the team.
    '/welcome-v2': '/welcome/',
  },
  
  build: {
    format: 'directory', // URLs like /about/ instead of /about.html
    assets: 'assets' // Assets folder name
  },
  
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  },
  
  // Ensure trailing slashes for consistent routing
  trailingSlash: 'always',
});
