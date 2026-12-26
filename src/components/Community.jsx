import { site } from '../data/site.js'

export default function Community() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">Community</span>
          <h2>Get one practice question every day</h2>
        </div>
        {site.telegram ? (
          <a className="btn solid" href={site.telegram}>Join on Telegram</a>
        ) : (
          <button className="btn ghost" type="button" disabled>Channel opening soon</button>
        )}
      </div>
    </section>
  )
}