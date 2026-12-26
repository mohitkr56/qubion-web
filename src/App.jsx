import Header from './components/Header.jsx'
import Community from './components/Community.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Edu from './components/Edu.jsx'
import EduHero from './components/EduHero.jsx'
import EduFeature from './components/EduFeature.jsx'
import EduCoursePathway from './components/EduCoursePathway.jsx'
import EduDailyMcqs from './components/EduDailyMcqs.jsx'
import EduCourseCatalog from './components/EduCourseCatalog.jsx'
import EduGoalChooser from './components/EduGoalChooser.jsx'
import EduHowItWorks from './components/EduHowItWorks.jsx'
import EduFaq from './components/EduFaq.jsx'
import Educator from './components/Educator.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import eduFeatures from './data/eduFeatures.js'
import courseCatalog from './data/courseCatalog.js'

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '')
  let page

  if (pathname === '/edu') {
    page = <Edu />
  } else {
    const coursePathway = courseCatalog.find((item) => item.path === pathname)
    const feature = eduFeatures.find((item) => pathname === `/edu/${item.slug}`)

    if (coursePathway) {
      page = <EduCoursePathway pathway={coursePathway} />
    } else if (feature) {
      page = <EduFeature feature={{ ...feature, index: eduFeatures.indexOf(feature) + 1 }} />
    } else if (pathname !== '') {
      page = (
        <>
          <Header />
          <main id="top">
            <section className="section">
              <div className="wrap">
                <h1>Page not found</h1>
                <p>The page you’re looking for doesn’t exist.</p>
                <a className="btn solid" href="/">Back to home</a>
              </div>
            </section>
          </main>
          <Footer />
        </>
      )
    } else {
      page = (
        <>
          <Header />
          <main id="top" className="edu-page">
            <EduHero />
            <EduGoalChooser />
            <EduDailyMcqs />
            <EduCourseCatalog />
            <Educator />
            <Community />
            <EduHowItWorks />
            <EduFaq />
            <Contact />
          </main>
          <Footer />
        </>
      )
    }
  }

  return (
    <>
      {page}
      <WhatsAppButton />
    </>
  )
}
