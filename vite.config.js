import {readFileSync} from 'node:fs';
import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';

// Режим комментариев есть на каждой странице: скрипт добавляется в любой HTML сайта сам, в коде страниц его не подключаю.
const reviewOnEveryPage = {
  name: 'review-on-every-page',
  transformIndexHtml: {order: 'pre', handler: () => [
    {tag: 'script', children: readFileSync(new URL('./src/review/shell.js', import.meta.url), 'utf8').replace(/^ *\/\/.*\n/gm, ''), injectTo: 'head-prepend'},
    {tag: 'script', attrs: {type: 'module', src: '/src/review/index.ts'}, injectTo: 'body'},
  ]},
};

export default defineConfig({
  plugins: [reviewOnEveryPage],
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
      fileURLToPath(new URL('./About/index.html', import.meta.url)),
      fileURLToPath(new URL('./Exhibitions/index.html', import.meta.url)),
      fileURLToPath(new URL('./Exhibitions/ICE-Barcelona/index.html', import.meta.url)),
    ]},
  },
  esbuild: {jsx: 'automatic'},
});
