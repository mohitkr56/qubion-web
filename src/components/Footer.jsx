import { Link } from 'react-router-dom'
import { visibleDivisions } from '../config/rollout.js'
import { divisions } from '../data/divisions.js'

export default function Footer() {
  const footerDivisions = visibleDivisions(divisions)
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
      <p className="site-footer-links">
        {footerDivisions.map((division) => <Link key={division.id} to={division.path}>{division.name}</Link>)}
        <Link to="/careers">Careers</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/contact">Contact</Link>
      </p>
      <p className="site-footer-copyright">© {new Date().getFullYear()} QUBION Technology</p>
    </footer>
  )
}
