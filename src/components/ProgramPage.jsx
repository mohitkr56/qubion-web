import courseCatalog from '../data/courseCatalog.js'
import { eduSiteCopy } from '../data/site.js'
import EduCoursePathway from './EduCoursePathway.jsx'
import PageMetadata from './PageMetadata.jsx'

export default function ProgramPage() {
  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.program} />
      <EduCoursePathway pathway={courseCatalog[0]} />
    </>
  )
}