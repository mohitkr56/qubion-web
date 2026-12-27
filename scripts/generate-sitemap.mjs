import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { features, isLive, visiblePrograms } from '../src/config/rollout.js'
import { divisions } from '../src/data/divisions.js'

const siteUrl = (process.env.VITE_SITE_URL || 'https://example.pages.dev').replace(/\/+$/, '')
const trainerRoutes = isLive('trainer')
  ? [
      '/trainer',
      ...(features.teams ? ['/trainer/teams'] : []),
      '/program',
      ...visiblePrograms().flatMap((program) => program.modules.map((module) => `/program/${module.slug}`)),
      '/practice',
      '/account',
      '/careers',
    ]
  : []
const divisionRoutes = divisions
  .filter(({ id }) => id !== 'trainer' && isLive(id))
  .map(({ path }) => path)
const alwaysLiveRoutes = ['/', '/about', '/contact', '/privacy']
const routes = [...alwaysLiveRoutes, ...trainerRoutes, ...divisionRoutes]
const escapeXml = (value) => value.replace(/[<>&"']/g, (character) => ({
  '<': '&lt;',
  '>': '&gt;',
  '&': '&amp;',
  '"': '&quot;',
  "'": '&apos;',
}[character]))
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) => `  <url><loc>${escapeXml(`${siteUrl}${route}`)}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
const sitemapPath = fileURLToPath(new URL('../public/sitemap.xml', import.meta.url))

writeFileSync(sitemapPath, sitemap)