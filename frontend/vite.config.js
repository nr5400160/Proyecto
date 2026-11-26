import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'


//configuracion
export default defineConfig({
  plugins: [react()],
  server: {
    https: {
      key: fs.readFileSync(new URL('../certs/localhost.key', import.meta.url)),
      cert: fs.readFileSync(new URL('../certs/localhost.crt', import.meta.url)),
    },
    port: 5173,
  },
});