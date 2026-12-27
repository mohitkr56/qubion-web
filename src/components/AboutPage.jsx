import { eduSiteCopy } from '../data/site.js'
import About from './About.jsx'
import Educator from './Educator.jsx'
import PageMetadata from './PageMetadata.jsx'
import Roadmap from './company/Roadmap.jsx'

export default function AboutPage() {
  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.about} />
      <Educator />
      <About />
      <Roadmap />
    </>
  )
}