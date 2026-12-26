import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Products from './components/Products.jsx'
import Process from './components/Process.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Edu from './components/Edu.jsx'
import EduFeature from './components/EduFeature.jsx'
import EduCoursePathway from './components/EduCoursePathway.jsx'
import eduFeatures from './data/eduFeatures.js'
import courseCatalog from './data/courseCatalog.js'

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '')

  if (pathname === '/edu') {
    return <Edu />
  }

  const coursePathway = courseCatalog.find((item) => item.path === pathname)
  if (coursePathway) {
    return <EduCoursePathway pathway={coursePathway} />
  }

  const feature = eduFeatures.find((item) => pathname === `/edu/${item.slug}`)
  if (feature) {
    return <EduFeature feature={{ ...feature, index: eduFeatures.indexOf(feature) + 1 }} />
  }

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Products />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
