import { site } from '../data/site.js'

function CoreDiagram() {
  return (
    <svg
      viewBox="0 0 480 440"
      role="img"
      aria-label="Diagram: the QUBION core in the centre, connected to four products: Edu, Business, Academy and Labs."
    >
      <line className="ln on" x1="75" y1="58" x2="240" y2="220" />
      <line className="ln" x1="405" y1="58" x2="240" y2="220" />
      <line className="ln" x1="75" y1="382" x2="240" y2="220" />
      <line className="ln" x1="405" y1="382" x2="240" y2="220" />
      <path className="core-top-face" d="M240 168 292 198 240 228 188 198Z" />
      <path className="core-left-face" d="M188 198 240 228V288L188 258Z" />
      <path className="core-right-face" d="M292 198 240 228V288L292 258Z" />
      <text x="240" y="318" textAnchor="middle" className="core-label">QUBION CORE</text>

      <a href="/edu" aria-label="Explore QUBION Edu">
        <g className="node live"><rect x="10" y="30" width="130" height="58" rx="12" /><text className="n" x="24" y="54">QUBION Edu</text><text className="s" x="24" y="73">BUILDING NOW</text></g>
      </a>
      <g className="node"><rect x="340" y="30" width="130" height="58" rx="12" /><text className="n" x="354" y="54">Business</text><text className="s" x="354" y="73">NEXT</text></g>
      <g className="node"><rect x="10" y="352" width="130" height="58" rx="12" /><text className="n" x="24" y="376">Academy</text><text className="s" x="24" y="395">ENQUIRIES OPEN</text></g>
      <g className="node"><rect x="340" y="352" width="130" height="58" rx="12" /><text className="n" x="354" y="376">Labs</text><text className="s" x="354" y="395">LATER</text></g>
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="tag">{site.name} &middot; India</span>
          <h1>
            Websites and software for businesses that are <em>ready to grow.</em>
          </h1>
          <p className="lead">{site.tagline} We build fast websites and custom software, and we teach Java full stack development.</p>
          <div className="cta">
            <a className="btn solid" href="#contact">Get a free quote</a>
            <a className="btn ghost" href="#services">See services</a>
          </div>
        </div>
        <div className="diagram">
          <CoreDiagram />
        </div>
      </div>
    </section>
  )
}
