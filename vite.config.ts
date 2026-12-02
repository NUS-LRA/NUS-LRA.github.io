import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The site is the organization's root GitHub Pages site
// (https://nus-lra.github.io/), so assets are served from "/". An absolute
// base also keeps the pre-rendered HTML (scripts/prerender.mjs) identical to
// what the browser renders when it hydrates.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
});
