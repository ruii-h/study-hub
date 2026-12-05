import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import lessonIds from './tools/lesson-ids.mjs';

// base './' + HashRouter => works on GitHub Pages (any repo path), Netlify, or opened from any static host.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), lessonIds()],
  build: { chunkSizeWarningLimit: 1500 },
});
