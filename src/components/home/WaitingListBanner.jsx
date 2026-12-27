import { site } from '../../data/site.js'

export default function WaitingListBanner({ copy }) {
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(copy.message)}`

  return (
    <section className="section home-waiting-list-section home-reveal" aria-labelledby="home-waiting-list-heading">
      <div className="wrap">
        <div className="home-waiting-list-banner">
          <div>
            <h2 id="home-waiting-list-heading">{copy.heading}</h2>
            <p>{copy.description}</p>
          </div>
          {site.whatsapp && (
            <a className="btn solid" href={href} target="_blank" rel="noopener noreferrer">
              {copy.button}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}