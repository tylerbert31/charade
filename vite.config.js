import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Social apps cache preview images by URL. The version is a hash of the image,
// so replacing public/og.png gives it a new URL automatically.
const ogVersion = () => ({
  name: 'og-version',
  transformIndexHtml(html) {
    const image = readFileSync(new URL('./public/og.png', import.meta.url))
    const hash = createHash('sha256').update(image).digest('hex').slice(0, 8)
    return html.replaceAll('%OG_VERSION%', hash)
  },
})

// The site is served from https://tylerbert31.github.io/charade/
export default defineConfig({
  base: '/charade/',
  plugins: [react(), ogVersion()],
})
