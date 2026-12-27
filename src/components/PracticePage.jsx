import { eduSiteCopy } from '../data/site.js'
import EduDailyMcqs from './EduDailyMcqs.jsx'
import PageMetadata from './PageMetadata.jsx'

export default function PracticePage() {
  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.practice} />
      <EduDailyMcqs />
    </>
  )
}