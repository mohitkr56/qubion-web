import { Link, useOutletContext } from 'react-router-dom'
import { getPracticeTracks } from '../data/practice/index.js'
import { eduSiteCopy } from '../data/site.js'
import EduDailyMcqs from './EduDailyMcqs.jsx'
import PageMetadata from './PageMetadata.jsx'

export default function PracticePage() {
  const { program, category } = useOutletContext()
  const tracks = program
    ? getPracticeTracks(program.id).filter((track) => Array.isArray(track.questions) && track.questions.length > 0)
    : []
  const metadata = program ? {
    title: `Practice | ${program.name} | QUBION Trainer`,
    description: `Practice questions for the ${program.name}.`,
  } : eduSiteCopy.metadata.practice

  return (
    <>
      <PageMetadata metadata={metadata} />
      {tracks.length > 0 ? (
        <EduDailyMcqs
          key={program.id}
          tracks={tracks}
          programId={program.id}
          eyebrow="PRACTICE"
          categoryLabel={category?.title}
          heading={`${program.shortName} practice`}
          description={`Practice ${program.shortName} with focused questions and clear explanations for each topic.`}
          practiceNote="Review each explanation as you practice."
        />
      ) : program ? (
        <section className="section">
          <div className="wrap">
            <p>Practice questions for this program are coming soon.</p>
            <Link to={`/trainer/${program.slug}/syllabus`}>Back to {program.shortName} syllabus</Link>
          </div>
        </section>
      ) : (
        <section className="section"><div className="wrap">No programs are available right now.</div></section>
      )}
    </>
  )
}