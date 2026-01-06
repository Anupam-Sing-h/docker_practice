// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // 👈 binds to 0.0.0.0 so Docker can expose it
    port: 5173,
    strictPort: true,
    watch: {
      usePolling: true, // 👈 enables reliable file watching inside Docker
      interval: 100,     // 👈 checks every 100ms (adjustable)
    },
  },
})

