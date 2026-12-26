import { defineConfig } from 'vite';

// Dev server with hot module reload. Edits in src/ appear in the open browser tab without a manual refresh.
// host: true lets other devices on the same network (for example a phone) open the preview.
export default defineConfig({
  server: { host: true, port: 5173, open: true },
  preview: { host: true, port: 4173 },
});
