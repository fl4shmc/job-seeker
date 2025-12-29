import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Preserve symlinks for PnP virtual links
    preserveSymlinks: true,
  },
  server: {
    fs: {
      // Allow access to Yarn cache and virtual links
      allow: [
        // Project root
        resolve(__dirname, '.'),
        // Yarn cache (local to project)
        resolve(__dirname, '.yarn'),
        // Yarn global cache (Windows location)
        ...(process.env.LOCALAPPDATA
          ? [resolve(process.env.LOCALAPPDATA, 'Yarn', 'Berry', 'cache')]
          : []),
      ],
    },
  },
  optimizeDeps: {
    // Disable optimization for packages that have issues with PnP
    // You can add more packages here if needed
    exclude: [],
    // Force re-optimization if virtual links change
    force: false,
    // Use esbuild options that work better with PnP
    esbuildOptions: {
      // Preserve symlinks
      preserveSymlinks: true,
    },
  },
  // Ensure proper path handling on Windows
  build: {
    commonjsOptions: {
      // Transform mixed modules
      transformMixedEsModules: true,
    },
  },
});
