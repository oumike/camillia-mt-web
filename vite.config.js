import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const rawBase = process.env.VITE_BASE_PATH || '/'
const normalizedBase = rawBase.startsWith('/') ? rawBase : `/${rawBase}`
const base = normalizedBase.endsWith('/') ? normalizedBase : `${normalizedBase}/`

// Proxy /firmware/* to the GitHub release CDN. esp-web-tools fetches the .bin
// from the browser, but GitHub release assets do not serve CORS headers, so we
// hand the request off to Vite (dev) / nginx (prod) which can fetch server-side.
export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/firmware/': {
        target: 'https://github.com',
        changeOrigin: true,
        followRedirects: true,
        rewrite: (path) => path.replace(/^\/firmware\//, '/oumike/camillia-mt/releases/download/'),
      },
      // The chat server page's flasher: same proxy, camillia-chat-server's releases.
      '/cs-firmware/': {
        target: 'https://github.com',
        changeOrigin: true,
        followRedirects: true,
        rewrite: (path) => path.replace(/^\/cs-firmware\//, '/oumike/camillia-chat-server/releases/download/'),
      },
      // The MeshCore page's flasher: camillia-mc's releases.
      '/mc-firmware/': {
        target: 'https://github.com',
        changeOrigin: true,
        followRedirects: true,
        rewrite: (path) => path.replace(/^\/mc-firmware\//, '/oumike/camillia-mc/releases/download/'),
      },
    },
  },
})
