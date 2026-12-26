import Logo from './Logo.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="nav">
        <a className="brand" href="/" aria-label="QUBION Technology home">
          <Logo size={34} />
          <span>
            QUBION<small>Technology</small>
          </span>
        </a>
        <nav aria-label="Main">
          <ul>
            <li><a href="/#services">Services</a></li>
            <li><a href="/#products">Products</a></li>
            <li><a href="/#process">How we work</a></li>
          </ul>
        </nav>
        <a className="btn solid sm" href="/#contact">Get a quote</a>
      </div>
    </header>
  )
}
