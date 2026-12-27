import { Link, useSearchParams } from 'react-router-dom'
import { visiblePrograms } from '../config/rollout.js'
import { getPracticeTracks } from '../data/practice/index.js'
import { eduSiteCopy } from '../data/site.js'
import EduDailyMcqs from './EduDailyMcqs.jsx'
import PageMetadata from './PageMetadata.jsx'
import ProgramSwitcher from './ProgramSwitcher.jsx'
import { getSelectedProgram } from '../lib/programSelection.js'

export default function PracticePage() {
  const [searchParams] = useSearchParams()
  const programs = visiblePrograms()
  const program = getSelectedProgram(searchParams.get('p'), programs)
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
          heading={program.id === 'java-developer' ? undefined : `${program.shortName} practice`}
          description={program.id === 'java-developer' ? undefined : `Practice questions for the ${program.name}.`}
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