import { eduSiteCopy } from '../data/site.js'
import Contact from './Contact.jsx'
import PageMetadata from './PageMetadata.jsx'

export default function ContactPage() {
  return (
    <>
      <PageMetadata metadata={eduSiteCopy.metadata.contact} />
      <Contact />
    </>
  )
}