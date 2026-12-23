import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';

export default defineConfig({
  appType: 'mpa',
  // Для GitHub Pages сайт живёт в подпапке: BASE_PATH=/altenar/ (см. scripts/rebase-dist.mjs)
  base: process.env.BASE_PATH || '/',
  build: {
    outDir: 'dist',
    rolldownOptions: {input: [
      fileURLToPath(new URL('./index.html', import.meta.url)),
      fileURLToPath(new URL('./Sportsbook/index.html', import.meta.url)),
      fileURLToPath(new URL('./Mobile-app/index.html', import.meta.url)),
      fileURLToPath(new URL('./Gaming-platform/index.html', import.meta.url)),
      fileURLToPath(new URL('./Front-end-API/index.html', import.meta.url)),
      fileURLToPath(new URL('./Widgets-library/index.html', import.meta.url)),
      fileURLToPath(new URL('./SSBT-monitoring/index.html', import.meta.url)),
      fileURLToPath(new URL('./Retail/index.html', import.meta.url)),
      fileURLToPath(new URL('./Exhibitions/index.html', import.meta.url)),
      fileURLToPath(new URL('./Exhibitions/ICE-Barcelona/index.html', import.meta.url)),
    ]},
  },
  esbuild: {jsx: 'automatic'},
});
