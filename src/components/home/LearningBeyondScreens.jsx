import { Accessibility, ArrowUpRight, Clock3, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'

const learningPillars = [
  {
    title: 'Listen Anywhere',
    description: 'Take audio lessons with you beyond your desk.',
    icon: Headphones,
  },
  {
    title: 'Accessible Learning',
    description: 'Choose an audio format alongside screen-based learning.',
    icon: Accessibility,
  },
  {
    title: 'Learn at Your Own Pace',
    description: 'Pause, replay, and return whenever it suits you.',
    icon: Clock3,
  },
]

export default function LearningBeyondScreens() {
  return (
    <section className="home-learning-section home-reveal" aria-labelledby="home-learning-heading">
      <div className="wrap">
        <div className="home-learning-intro">
          <div className="home-learning-copy">
            <span className="tag">QUBION LISTEN</span>
            <h2 id="home-learning-heading">Learning Beyond Screens.</h2>
            <p className="home-learning-subtitle">Knowledge should travel with you.</p>
            <p className="home-learning-description">
              Education shouldn&apos;t stop when you leave your desk. Learn, listen and revise wherever life takes you. QUBION makes learning more flexible and accessible.
            </p>
            <Link className="home-learning-cta" to="/trainer/java-developer/listen">
              Explore QUBION Listen
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="home-learning-wave" aria-hidden="true">
            {Array.from({ length: 17 }, (_, index) => <span key={index} />)}
          </div>
        </div>

        <ul className="home-learning-pillars">
          {learningPillars.map(({ title, description, icon: Icon }, index) => (
            <li className="home-learning-pillar" key={title}>
              <span className="home-learning-pillar-icon"><Icon aria-hidden="true" /></span>
              <div>
                <span className="home-learning-pillar-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}