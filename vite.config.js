import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages 部署路径:https://<user>.github.io/joyhappy/
  // 若仓库名不叫 joyhappy,把下面这行改成 '/<你的仓库名>/'
  base: '/joyhappy/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    open: false
  }
});
