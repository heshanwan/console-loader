import { defineConfig } from 'vite';
import { crx } from '@crxjs/vite-plugin';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import manifest from './src/manifest.json';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  root: 'src',
  
  plugins: [
    crx({ manifest }),
  ],
  
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@inject': resolve(__dirname, 'src/inject'),
      '@utils': resolve(__dirname, 'src/utils'),
    },
  },
});