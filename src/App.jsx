import { useEffect } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext.jsx'
import AboutPage from './components/AboutPage.jsx'
import AccountDashboard from './components/AccountDashboard.jsx'
import Business from './pages/Business.jsx'
import ContactPage from './components/ContactPage.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import HomePage from './components/HomePage.jsx'
import ModulePage from './components/ModulePage.jsx'
import NotFoundPage from './components/NotFoundPage.jsx'
import PracticePage from './components/PracticePage.jsx'
import ProgramPage from './components/ProgramPage.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import Careers from './pages/Careers.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="top" className="edu-page">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="program" element={<ProgramPage />} />
          <Route path="program/:slug" element={<ModulePage />} />
          <Route path="practice" element={<PracticePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="careers" element={<Careers />} />
          <Route path="business" element={<Business />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="account" element={<AccountDashboard />} />
          <Route path="login" element={<Navigate to="/account?mode=login" replace />} />
          <Route path="signup" element={<Navigate to="/account?mode=signup" replace />} />
          <Route path="edu" element={<Navigate to="/" replace />} />
          <Route path="edu/courses" element={<Navigate to="/program" replace />} />
          <Route path="edu/daily-mcqs" element={<Navigate to="/practice" replace />} />
          <Route path="edu/*" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
