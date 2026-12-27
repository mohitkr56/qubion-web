import { Link } from 'react-router-dom'
import { eduSiteCopy } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <picture>
        <source srcSet="/brand/logo-badge-512.webp" type="image/webp" />
        <img
          className="brand-badge footer-brand-badge"
          src="/brand/logo-badge-512.png"
          width="512"
          height="512"
          alt="QUBION Technology logo"
          loading="lazy"
        />
      </picture>
      <p>{eduSiteCopy.footer.productStatement}</p>
      <p>{eduSiteCopy.footer.legalNotice}</p>
      <p><Link to="/business">For business</Link></p>
      <p><Link to="/careers">Careers</Link></p>
    </footer>
  )
}
