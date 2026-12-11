import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const ngrokHosts = ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.app', '.ngrok.dev', '.ngrok.io'];

export default defineConfig({
  plugins: [react()],
  server: { open: false, allowedHosts: ngrokHosts },
  preview: { allowedHosts: ngrokHosts },
});
