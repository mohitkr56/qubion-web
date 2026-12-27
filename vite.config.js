import { readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { features } from './src/config/rollout.js'

const fallbackSiteUrl = 'https://example.pages.dev'

function seoFilesPlugin(siteUrl) {
  let outputDirectory = ''

  return {
    name: 'qubion-seo-files',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const indexPath = join(outputDirectory, 'index.html')
      const indexHtml = readFileSync(indexPath, 'utf8')
        .replace('content="https://example.pages.dev/"', `content="${siteUrl}/"`)
      writeFileSync(indexPath, indexHtml)
      const robotsPath = join(outputDirectory, 'robots.txt')
      const robots = readFileSync(robotsPath, 'utf8')
        .replace(/^Sitemap: .*$/m, `Sitemap: ${siteUrl}/sitemap.xml`)
      writeFileSync(robotsPath, robots)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || fallbackSiteUrl).replace(/\/+$/, '')

  return {
    plugins: [react(), seoFilesPlugin(siteUrl)],
    define: {
      'import.meta.env.QUBION_COMMENTS_ENABLED': JSON.stringify(features.comments),
    },
  }
})
