import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Las librerías van aparte: cambian poco y el navegador las conserva entre despliegues.
        codeSplitting: {
          groups: [
            { name: 'vue', test: /node_modules[\\/](\.pnpm[\\/])?(vue|@vue|pinia|@vueuse)[\\/@+]/, priority: 30 },
            { name: 'reka', test: /node_modules[\\/](\.pnpm[\\/])?(reka-ui|@floating-ui|@internationalized)[\\/@+]/, priority: 20 },
            // Sin el CSS, que se queda en la hoja principal y en su orden.
            { name: 'vendor', test: /node_modules(?!.*\.css)/, priority: 10 },
          ],
        },
      },
    },
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
