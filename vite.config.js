import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/contact-enquiry': {
        target: 'https://contact.aszapp.in',
        changeOrigin: true,
        rewrite: () => '/api/ContactEnquiry/submit',
      },
    },
  },
})
