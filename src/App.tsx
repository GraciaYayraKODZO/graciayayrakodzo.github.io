import { BrowserRouter, Navigate, Outlet, Route, Routes, useParams } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { LanguageProvider } from './context/LanguageContext'
import { LightboxProvider } from './context/LightboxContext'
import { AboutPage } from './pages/AboutPage'
import { AwardsPage } from './pages/AwardsPage'
import { CertificationsPage } from './pages/CertificationsPage'
import { CommitmentsPage } from './pages/CommitmentsPage'
import { ContactPage } from './pages/ContactPage'
import { CvPage } from './pages/CvPage'
import { GalleryPage } from './pages/GalleryPage'
import { HomePage } from './pages/HomePage'
import { JourneyPage } from './pages/JourneyPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PressPage } from './pages/PressPage'
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { detectLang, isLang } from './lib/i18n'
import { ROUTES } from './lib/routes'

function LanguageGate() {
  const { lang } = useParams()

  if (!isLang(lang)) {
    return <Navigate to={`/${detectLang()}`} replace />
  }

  return (
    <LanguageProvider lang={lang}>
      <LightboxProvider>
        <Layout>
          <Outlet />
        </Layout>
      </LightboxProvider>
    </LanguageProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={`/${detectLang()}`} replace />} />

        <Route path="/:lang" element={<LanguageGate />}>
          <Route index element={<HomePage />} />

          <Route path={ROUTES.about.fr} element={<AboutPage />} />
          <Route path={ROUTES.about.en} element={<AboutPage />} />

          <Route path={ROUTES.projects.fr} element={<ProjectsPage />} />
          <Route path={ROUTES.projects.en} element={<ProjectsPage />} />

          <Route path={ROUTES.project.fr} element={<ProjectCaseStudyPage />} />
          <Route path={ROUTES.project.en} element={<ProjectCaseStudyPage />} />

          <Route path={ROUTES.journey.fr} element={<JourneyPage />} />
          <Route path={ROUTES.journey.en} element={<JourneyPage />} />

          <Route path={ROUTES.commitments.fr} element={<CommitmentsPage />} />
          <Route path={ROUTES.commitments.en} element={<CommitmentsPage />} />

          <Route path={ROUTES.awards.fr} element={<AwardsPage />} />
          <Route path={ROUTES.awards.en} element={<AwardsPage />} />

          <Route path={ROUTES.certifications.fr} element={<CertificationsPage />} />
          <Route path={ROUTES.certifications.en} element={<CertificationsPage />} />

          <Route path={ROUTES.press.fr} element={<PressPage />} />
          <Route path={ROUTES.press.en} element={<PressPage />} />

          <Route path={ROUTES.gallery.fr} element={<GalleryPage />} />
          <Route path={ROUTES.gallery.en} element={<GalleryPage />} />

          <Route path={ROUTES.cv.fr} element={<CvPage />} />
          <Route path={ROUTES.cv.en} element={<CvPage />} />

          <Route path={ROUTES.contact.fr} element={<ContactPage />} />
          <Route path={ROUTES.contact.en} element={<ContactPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="*" element={<Navigate to={`/${detectLang()}`} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
