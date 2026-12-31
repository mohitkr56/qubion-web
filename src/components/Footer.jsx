import { Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { visibleDivisions } from '../config/rollout.js'
import { divisions } from '../data/divisions.js'
import { eduSiteCopy } from '../data/site.js'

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
      <div className="footer-connect">
        <div className="footer-qr-frame">
          <QRCodeSVG
            value="https://qubion.pages.dev/"
            size={152}
            level="H"
            includeMargin
            title="Scan to visit QUBION Technology"
            imageSettings={{
              src: '/brand/logo-mark-256.png',
              width: 36,
              height: 36,
              excavate: true,
            }}
          />
        </div>
        <div className="footer-connect-copy">
          <p className="footer-connect-eyebrow">SCAN TO CONNECT</p>
          <p className="footer-connect-title">Explore QUBION Technology</p>
          <p className="footer-connect-tagline">LEARN | BUILD | INNOVATE</p>
        </div>
      </div>
      <p>{eduSiteCopy.footer.productStatement}</p>
      <p>{eduSiteCopy.footer.legalNotice}</p>
      <p className="site-footer-links">
        {footerDivisions.map((division) => <Link key={division.id} to={division.path}>{division.name}</Link>)}
        <Link to="/careers">Careers</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/contact">Contact</Link>
      </p>
    </footer>
  )
}
