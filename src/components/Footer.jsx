import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      &copy; {site.year} {site.name}. All rights reserved.
    </footer>
  )
}
