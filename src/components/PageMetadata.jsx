import { useEffect } from 'react'
import { siteUrl } from '../data/seo.js'

export default function PageMetadata({ metadata }) {
  useEffect(() => {
    const title = metadata.exactTitle || metadata.title.endsWith(' | QUBION')
      ? metadata.title
      : `${metadata.title} | QUBION`
    document.title = title

    const setMetaContent = (selector, attributes, content) => {
      let tag = document.querySelector(selector)
      if (!tag) {
        tag = document.createElement('meta')
        Object.entries(attributes).forEach(([name, value]) => tag.setAttribute(name, value))
        document.head.append(tag)
      }
      tag.content = content
    }

    setMetaContent('meta[name="description"]', { name: 'description' }, metadata.description)
    setMetaContent('meta[property="og:title"]', { property: 'og:title' }, title)
    setMetaContent('meta[property="og:description"]', { property: 'og:description' }, metadata.description)
    setMetaContent('meta[property="og:url"]', { property: 'og:url' }, `${siteUrl}${window.location.pathname}`)
    setMetaContent('meta[name="twitter:title"]', { name: 'twitter:title' }, title)
    setMetaContent('meta[name="twitter:description"]', { name: 'twitter:description' }, metadata.description)
  }, [metadata])

  return null
}