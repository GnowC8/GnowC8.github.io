import { copyFileSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'prepare-gh-pages-bundle',
      closeBundle() {
        const distDir = resolve(__dirname, 'dist');
        copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'));
        writeFileSync(resolve(distDir, '.nojekyll'), '');
        const localViewerCopy = resolve(distDir, 'lab-viewer.html');
        if (existsSync(localViewerCopy)) {
          rmSync(localViewerCopy, { force: true });
        }
      },
    },
  ],
});
