import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/webdev-router-lab-kuzmin/' : '/',
  plugins: [react()],
}));
