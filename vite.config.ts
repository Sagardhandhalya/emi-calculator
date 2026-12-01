import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** GitHub Pages project site; omit in dev/test/CI for root base. */
const base = process.env.VITE_BASE_PATH ?? '/';

export default defineConfig({
  base,
  plugins: [react()],
});
