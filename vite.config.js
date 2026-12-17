import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración de Vite: es la herramienta que compila la versión web.
export default defineConfig({
  plugins: [react()],
});
