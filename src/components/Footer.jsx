import { eduSiteCopy } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>{eduSiteCopy.footer.productStatement}</p>
      <p>{eduSiteCopy.footer.legalNotice}</p>
    </footer>
  )
}
