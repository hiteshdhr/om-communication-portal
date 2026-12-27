import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronRight, Building2, Factory, Home, Store } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

const bundles = [
  {
    title: 'Residential High-Rise & Society Bundle',
    icon: Home,
    subtitle: 'Integrated Community Safety & Voice Infrastructure',
    components: ['Perimeter & Gate IP CCTV Surveillance', 'Riser Shaft Multi-Line EPABX Intercom', 'Multi-Apartment Video Door Phones', 'Boom Barrier RFID Vehicle Access', 'Comprehensive Preventative AMC'],
    desc: 'Single-vendor turnkey accountability eliminating conflicts between separate camera, intercom, and gate automation contractors.'
  },
  {
    title: 'Industrial Plant & Warehouse Bundle',
    icon: Factory,
    subtitle: 'Heavy-Duty Industrial Security & Workforce Tracking',
    components: ['Long-Range Perimeter Night Vision Cameras', 'Loading Bay & Machinery CCTV Monitoring', 'Multi-Shift Biometric Attendance Terminals', 'Metallic Conduit & Server Rack Infrastructure', 'Scheduled Breakdown & Preventative AMC Support'],
    desc: 'Engineered for demanding manufacturing and logistics environments with surge protection and structured distribution.'
  },
  {
    title: 'Corporate Headquarters & Office Bundle',
    icon: Building2,
    subtitle: 'Executive Communication & Smart Access Control',
    components: ['Multi-Extension Office PABX & IVR System', 'Biometric Access Control on Glass Doors', 'Discreet Corridor & Server Room CCTV', 'Structured CAT6 Data/Voice Cabling', 'Annual Maintenance & Support Contract'],
    desc: 'Aesthetic, concealed wiring and seamless communication infrastructure tailored for professional corporate workspaces.'
  },
  {
    title: 'Multi-Branch Commercial & Retail Bundle',
    icon: Store,
    subtitle: 'Loss Prevention & Centralized Multi-Store Feeds',
    components: ['High-Detail POS Cash Counter CCTV', 'Central Remote Feeds for HQ / Owners', 'Stockroom Biometric Entry Authorization', 'Compact Aesthetic Dome Cameras', 'Preventative Operational Maintenance'],
    desc: 'Multi-outlet loss prevention and remote management for business owners operating across multiple NCR locations.'
  },
]

export default function SolutionsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Turnkey Security & Infrastructure Solutions | OM Communication"
        description="Consolidate CCTV, EPABX intercoms, access control, and structured cabling into unified turnkey solution packages for residential, commercial, and industrial facilities in Delhi-NCR."
        canonical="/solutions"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/' },
            { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/solutions' }
          ]
        }}
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: "Solutions" }]}
          title="Integrated Security & Telecom Solutions"
          lede="Consolidate your security, surveillance, telecom, and structured cabling under one engineering partner with end-to-end design, deployment, and ongoing AMC warranty across Delhi-NCR."
        />

        {/* Supporting Solutions Visual Banner */}
        <div style={{
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid var(--border-light)',
          marginBottom: 48,
          background: 'var(--bg-surface)',
          boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
        }}>
          <img
            src={images.preview.collage}
            alt="OM Communication turnkey solutions collage spanning structured cabling, AMC maintenance, conduit wiring, and turnkey projects"
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 420, objectFit: 'cover' }}
            loading="eager"
          />
        </div>

        {/* Bundles Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28, marginBottom: 56 }}>
          {bundles.map(b => (
            <div
              key={b.title}
              style={{
                background: 'var(--bg-card)',
                borderRadius: 14,
                border: '1px solid var(--border-color)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.2s ease'
              }}
            >
              <div>
                <div style={{
                  width: 48, height: 48, borderRadius: 10,
                  background: 'var(--bg-blush)', border: '1px solid var(--border-red)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20
                }}>
                  <b.icon size={24} color="var(--red-primary)" />
                </div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 6, letterSpacing: '-0.01em' }}>
                  {b.title}
                </h2>
                <div style={{ color: 'var(--red-primary)', fontSize: '0.8125rem', fontWeight: 600, marginBottom: 14 }}>
                  {b.subtitle}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: 20 }}>
                  {b.desc}
                </p>
                <div style={{
                  background: 'var(--bg-surface)',
                  borderRadius: 10,
                  padding: 16,
                  border: '1px solid var(--border-light)',
                  marginBottom: 24
                }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                    Bundled Sub-Systems:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {b.components.map(comp => (
                      <div key={comp} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                        <CheckCircle2 size={14} color="var(--red-primary)" style={{ flexShrink: 0 }} />
                        <span>{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                to="/get-help"
                className="btn-secondary"
                style={{ justifyContent: 'center', width: '100%', padding: '10px 16px' }}
              >
                Book a site visit <ChevronRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        {/* The Turnkey Advantage */}
        <div style={{
          padding: 36,
          borderRadius: 14,
          marginBottom: 48,
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)'
        }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', textAlign: 'center', marginBottom: 28, letterSpacing: '-0.01em' }}>
            The Turnkey Single-Vendor Advantage
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            <div style={{ background: 'var(--bg-card)', padding: 20, borderRadius: 10, border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 4 }}>15+ Years Track Record</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Hundreds of completed commercial &amp; residential security &amp; intercom projects across Delhi-NCR.</div>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: 20, borderRadius: 10, border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 4 }}>End-to-End Execution</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Site survey, wiring layout, equipment mounting, IP setup, and ongoing AMC maintenance.</div>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: 20, borderRadius: 10, border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 4 }}>Enterprise Brands</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Authorized deployment of Hikvision, CP PLUS, Matrix, Matrix Comsec, and Panasonic hardware.</div>
            </div>
          </div>
        </div>

        <ClosingCTA
          title="Have a requirement for your site?"
          text="Book a site visit and our engineers will put together a package that fits your building."
        />
      </div>

      <Footer />
    </div>
  )
}
