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
  const isEducationProgram = category?.id === 'education'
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
          eyebrow={category?.practiceEyebrow}
          heading={isEducationProgram
            ? `${program.shortName} practice for teaching aspirants`
            : 'IT practice for developers and career switchers'}
          description={isEducationProgram
            ? `Prepare for ${program.shortName.replace(/ Preparation$/, '')} with topic-based practice questions and clear explanations for teaching aspirants.`
            : `Learn ${program.shortName} through topic-based practice questions and clear explanations.`}
          practiceNote={isEducationProgram
            ? `${program.shortName} · Review each explanation as you prepare for the exam.`
            : `Starter ${program.shortName} practice · Use the explanations to build skills for developers and career switchers.`}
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