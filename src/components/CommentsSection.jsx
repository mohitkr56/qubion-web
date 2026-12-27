import { useEffect, useRef, useState } from 'react'
import { features } from '../config/rollout.js'
import { site } from '../data/site.js'

function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export default function CommentsSection({ term, title }) {
  const regionRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const config = site.giscus
  const isConfigured = [config.repo, config.repoId, config.category, config.categoryId]
    .every((value) => typeof value === 'string' && value.trim() !== '')

  useEffect(() => {
    const region = regionRef.current
    return () => region?.replaceChildren()
  }, [])

  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return undefined

    const observer = new MutationObserver(() => {
      const iframe = regionRef.current?.querySelector('iframe.giscus-frame')
      if (!iframe?.contentWindow) return

      iframe.contentWindow.postMessage(
        { giscus: { setConfig: { theme: currentTheme() } } },
        'https://giscus.app',
      )
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    return () => observer.disconnect()
  }, [])

  if (!features.comments) return null
  if (!isConfigured) {
    return import.meta.env.DEV
      ? <p className="module-topic-duration" role="status">Giscus values missing in src/data/site.js</p>
      : null
  }

  const loadComments = () => {
    if (loaded || !regionRef.current) return

    const script = document.createElement('script')
    script.src = 'https://giscus.app/client.js'
    script.async = true
    script.crossOrigin = 'anonymous'
    script.setAttribute('data-repo', config.repo.trim())
    script.setAttribute('data-repo-id', config.repoId.trim())
    script.setAttribute('data-category', config.category.trim())
    script.setAttribute('data-category-id', config.categoryId.trim())
    script.setAttribute('data-mapping', 'specific')
    script.setAttribute('data-term', term)
    script.setAttribute('data-strict', '1')
    script.setAttribute('data-reactions-enabled', '1')
    script.setAttribute('data-emit-metadata', '0')
    script.setAttribute('data-input-position', 'top')
    script.setAttribute('data-theme', currentTheme())
    script.setAttribute('data-lang', 'en')
    script.setAttribute('data-loading', 'lazy')
    regionRef.current.append(script)
    setLoaded(true)
    regionRef.current.focus()
  }

  return (
    <section className="section module-topics-section" aria-labelledby="comments-heading">
      <div className="wrap">
        <header className="edu-course-heading module-topics-heading">
          <h2 id="comments-heading">Questions and comments</h2>
          <p>Ask a doubt or share feedback. You need a free GitHub account to comment.</p>
        </header>
        <button className="btn outline" type="button" onClick={loadComments} disabled={loaded}>
          {loaded ? 'Comments loaded' : 'Load comments'}
        </button>
        <p className="module-topic-duration">
          Comments are provided by Giscus and stored in GitHub Discussions. Loading them connects to giscus.app and github.com.
        </p>
        <div
          ref={regionRef}
          className="module-topic-list"
          role="region"
          aria-label={`Comments for ${title}`}
          tabIndex={-1}
        />
        <section aria-labelledby="community-rules-heading">
          <h3 id="community-rules-heading">Community rules</h3>
          <ul>
            <li>Be kind and respectful.</li>
            <li>No spam or links to other sites.</li>
            <li>Do not share personal details.</li>
          </ul>
          <p>We may remove comments that break these rules.</p>
        </section>
      </div>
    </section>
  )
}