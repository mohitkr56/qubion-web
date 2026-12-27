import { Link } from 'react-router-dom'
import { visibleDivisions } from '../config/rollout.js'
import { divisions } from '../data/divisions.js'

const products = visibleDivisions(divisions)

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
          {products.map((product) => {
            const isLive = product.status === 'live'

            return (
              <article className={`card${isLive ? ' feature' : ''}`} key={product.id}>
                <span className={`pill ${isLive ? 'build' : 'next'}`}>{isLive ? 'Live' : 'Coming soon'}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                {isLive && <Link className="card-action" to={product.path}>Explore {product.name} →</Link>}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
