import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Bind to 0.0.0.0 and allow any host so the Arena live-preview proxy works.
// App code only uses relative / hash routes — never localhost URLs.
// Port 5174 (5173 is the client portal; 4174 preview).
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5174,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4174,
    allowedHosts: true,
  },
})
