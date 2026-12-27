import { site } from '../data/site.js'
import { visibleDivisions } from '../config/rollout.js'
import { divisions } from '../data/divisions.js'

const divisionNodes = visibleDivisions(divisions).slice(0, 4)
const nodePositions = [
  { x: 10, y: 30, lineX: 75, lineY: 58 },
  { x: 340, y: 30, lineX: 405, lineY: 58 },
  { x: 10, y: 352, lineX: 75, lineY: 382 },
  { x: 340, y: 352, lineX: 405, lineY: 382 },
]

function CoreDiagram() {
  return (
    <svg
      viewBox="0 0 480 440"
      role="img"
      aria-label={`Diagram: the QUBION core connected to ${divisionNodes.map((division) => division.name).join(', ')}.`}
    >
      {divisionNodes.map((division, index) => {
        const position = nodePositions[index]
        const isLive = division.status === 'live'

        return (
          <g key={division.id}>
            <line className={`ln${isLive ? ' on' : ''}`} x1={position.lineX} y1={position.lineY} x2="240" y2="220" />
            <a href={division.path} aria-label={`Open ${division.name}`}>
              <g className={`node${isLive ? ' live' : ''}`}>
                <rect x={position.x} y={position.y} width="130" height="58" rx="12" />
                <text className="n" x={position.x + 14} y={position.y + 24}>{division.name}</text>
                <text className="s" x={position.x + 14} y={position.y + 43}>{isLive ? 'LIVE' : 'COMING SOON'}</text>
              </g>
            </a>
          </g>
        )
      })}
      <path className="core-top-face" d="M240 168 292 198 240 228 188 198Z" />
      <path className="core-left-face" d="M188 198 240 228V288L188 258Z" />
      <path className="core-right-face" d="M292 198 240 228V288L292 258Z" />
      <text x="240" y="318" textAnchor="middle" className="core-label">QUBION CORE</text>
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
          <p className="lead">{site.tagline} QUBION Trainer shares Java topics and practice as they are ready.</p>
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
