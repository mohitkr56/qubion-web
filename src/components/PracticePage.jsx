import { Link, useSearchParams } from 'react-router-dom'
import { livePrograms } from '../config/rollout.js'
import { getPracticeTracks } from '../data/practice/index.js'
import { getProgramCategory } from '../data/programs/index.js'
import { eduSiteCopy } from '../data/site.js'
import EduDailyMcqs from './EduDailyMcqs.jsx'
import PageMetadata from './PageMetadata.jsx'
import ProgramSwitcher from './ProgramSwitcher.jsx'
import { getSelectedProgram } from '../lib/programSelection.js'

export default function PracticePage() {
  const [searchParams] = useSearchParams()
  const programs = livePrograms()
  const program = getSelectedProgram(searchParams.get('p'), programs)
  const category = getProgramCategory(program?.category)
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
      <ProgramSwitcher programs={programs} selectedProgramId={program?.id} basePath="/practice" />
      {tracks.length > 0 ? (
        <EduDailyMcqs
          key={program.id}
          tracks={tracks}
          programId={program.id}
          eyebrow="PRACTICE"
          categoryLabel={category?.label}
          heading={`${program.shortName} practice`}
          description={`Practice ${program.shortName} with focused questions and clear explanations for each topic.`}
          practiceNote="Review each explanation as you practice."
        />
      ) : program ? (
        <section className="section">
          <div className="wrap">
            <p>Practice questions for this program are coming soon.</p>
            <Link to={`/program?p=${encodeURIComponent(program.id)}`}>Back to {program.shortName} program</Link>
          </div>
        </section>
      ) : (
        <section className="section"><div className="wrap">No programs are available right now.</div></section>
      )}
    </>
  )
}