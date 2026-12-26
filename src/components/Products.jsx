import { products } from '../data/site.js'

export default function Products() {
  return (
    <section id="products" className="section">
      <div className="wrap">
        <div className="sec-head">
          <span className="tag">Products</span>
          <h2>One core platform, many products.</h2>
          <p>Each product reuses the same foundation, so new ones reach real users faster.</p>
        </div>
        <div className="grid">
          {products.map((p, i) => (
            i === 0 ? (
              <a className="card feature card-link" href="/edu" key={p.name}>
                <span className={`pill ${p.state}`}>{p.status}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <span className="card-action">Explore QUBION Edu &rarr;</span>
              </a>
            ) : (
              <article className="card" key={p.name}>
                <span className={`pill ${p.state}`}>{p.status}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </article>
            )
          ))}
        </div>
      </div>
    </section>
  )
}
