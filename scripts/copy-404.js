import { copyFileSync, existsSync } from 'fs';
if (existsSync('dist/index.html')) {
  copyFileSync('dist/index.html', 'dist/404.html');
  console.log('Created 404.html for SPA fallback');
}
