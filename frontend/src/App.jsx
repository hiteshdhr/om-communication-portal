import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { MotionConfig } from 'framer-motion'
import PageSkeleton from './components/PageSkeleton'

// The home page ships in the main bundle; every other page loads on demand.
import LandingPage from './pages/LandingPage'
const QuoteEstimator = lazy(() => import('./pages/QuoteEstimator'))
const ComplaintDesk = lazy(() => import('./pages/ComplaintDesk'))
const InvoicePayment = lazy(() => import('./pages/InvoicePayment'))
const AdminLogin = lazy(() => import('./pages/AdminLogin'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))

// New dedicated multi-page routes
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServicesOverviewPage = lazy(() => import('./pages/ServicesOverviewPage'))
const CctvPage = lazy(() => import('./pages/services/CctvPage'))
const EpabxPage = lazy(() => import('./pages/services/EpabxPage'))
const VdpPage = lazy(() => import('./pages/services/VdpPage'))
const BiometricsPage = lazy(() => import('./pages/services/BiometricsPage'))
const AmcPage = lazy(() => import('./pages/services/AmcPage'))
const NetworkingPage = lazy(() => import('./pages/services/NetworkingPage'))

const IndustriesOverviewPage = lazy(() => import('./pages/IndustriesOverviewPage'))
const ResidentialPage = lazy(() => import('./pages/industries/ResidentialPage'))
const FactoriesPage = lazy(() => import('./pages/industries/FactoriesPage'))
const OfficesPage = lazy(() => import('./pages/industries/OfficesPage'))
const RetailPage = lazy(() => import('./pages/industries/RetailPage'))
const SchoolsPage = lazy(() => import('./pages/industries/SchoolsPage'))
const CityPage = lazy(() => import('./pages/locations/CityPage'))

const SolutionsPage = lazy(() => import('./pages/SolutionsPage'))
const InstallationPage = lazy(() => import('./pages/InstallationPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const LLMInfoPage = lazy(() => import('./pages/LLMInfoPage'))
const GetHelpPage = lazy(() => import('./pages/GetHelpPage'))

// When VITE_ADMIN_URL points at the new Next.js staff portal, the old admin
// routes forward there; unset, the existing admin pages keep working as before.
const NEW_ADMIN_URL = (import.meta.env.VITE_ADMIN_URL || '').replace(/\/+$/, '')

function AdminRoute({ children }) {
  if (NEW_ADMIN_URL) {
    window.location.replace(`${NEW_ADMIN_URL}/admin`)
    return null
  }
  return children
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('om_admin_token')
  return token ? children : <Navigate to="/admin/login" replace />
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#0f2035',
            color: '#F8FAFC',
            border: '1px solid rgba(197,160,63,0.3)',
            borderRadius: '10px',
          },
          success: { iconTheme: { primary: '#22c55e', secondary: '#0f2035' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#0f2035' } },
        }}
      />
      <Suspense fallback={<PageSkeleton />}>
      <Routes>
        {/* Core Public Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />

        {/* Services Spectrum */}
        <Route path="/services" element={<ServicesOverviewPage />} />
        <Route path="/services/cctv" element={<CctvPage />} />
        <Route path="/services/epabx" element={<EpabxPage />} />
        <Route path="/services/vdp" element={<VdpPage />} />
        <Route path="/services/biometrics" element={<BiometricsPage />} />
        <Route path="/services/amc" element={<AmcPage />} />
        <Route path="/services/networking" element={<NetworkingPage />} />

        {/* Industries Served */}
        <Route path="/industries" element={<IndustriesOverviewPage />} />
        <Route path="/industries/residential" element={<ResidentialPage />} />
        <Route path="/industries/factories" element={<FactoriesPage />} />
        <Route path="/industries/offices" element={<OfficesPage />} />
        <Route path="/industries/retail" element={<RetailPage />} />
        <Route path="/industries/schools" element={<SchoolsPage />} />

        {/* Local service-area pages */}
        <Route path="/cctv-installation/:city" element={<CityPage />} />

        {/* Solutions & Installation Workflow */}
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/installation" element={<InstallationPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Service Portal — unified customer request entry */}
        <Route path="/get-help" element={<GetHelpPage />} />

        {/* Dynamic Service Quote & Complaint Desk */}
        <Route path="/quote" element={<QuoteEstimator />} />
        <Route path="/complaint" element={<ComplaintDesk />} />
        <Route path="/pay/:invoiceNumber" element={<InvoicePayment />} />

        {/* Admin Portal */}
        <Route path="/admin/login" element={<AdminRoute><AdminLogin /></AdminRoute>} />
        <Route path="/admin/dashboard" element={
          <AdminRoute><ProtectedRoute><AdminDashboard /></ProtectedRoute></AdminRoute>
        } />

        {/* Catch-all redirect */}
        <Route path="/llm" element={<LLMInfoPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
    </MotionConfig>
  )
}
