// Setările pentru Vite, programul care pornește și construiește site-ul React.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Site-ul stă pe GitHub Pages la adresa .../Proiect-Informatica-aplicata/
  base: '/Proiect-Informatica-aplicata/',
})
