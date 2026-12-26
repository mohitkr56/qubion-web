import Logo from './Logo.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="nav">
        <a className="brand" href="/" aria-label="QUBION Edu home">
          <Logo size={34} />
          <span>
            QUBION Edu<small>by QUBION Technology</small>
          </span>
        </a>
        <nav aria-label="Main">
          <ul>
            <li><a href="/edu/courses">Courses</a></li>
            <li><a href="/edu/daily-mcqs">Daily MCQs</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </nav>
        <a className="btn solid sm" href="/edu/daily-mcqs">Practice free</a>
      </div>
    </header>
  )
}
