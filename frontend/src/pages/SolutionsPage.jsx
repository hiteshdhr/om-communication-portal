import { Link } from 'react-router-dom'
import { CheckCircle2, Building2, Factory, Home, Store } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

const bundles = [
  {
    title: 'Housing societies and apartments',
    icon: Home,
    subtitle: 'Gate cameras, intercom and entry for every flat',
    components: ['Gate and boundary IP cameras', 'Riser shaft intercom to the flats', 'Video door phones for apartments', 'RFID boom barrier for vehicles', 'Yearly AMC with routine checks'],
    desc: 'One team for cameras, intercom and gate, so no contractor blames another.'
  },
  {
    title: 'Factories and warehouses',
    icon: Factory,
    subtitle: 'Boundary cameras and shift attendance',
    components: ['Long-range night vision boundary cameras', 'Cameras on loading bays and machines', 'Biometric attendance for every shift', 'Metal conduit and server rack', 'AMC for breakdowns and routine checks'],
    desc: 'Built for busy plants, with surge protection and tidy cable runs.'
  },
  {
    title: 'Offices',
    icon: Building2,
    subtitle: 'Desk phones and door access',
    components: ['Office PABX with extensions and IVR', 'Biometric access on glass doors', 'Discreet corridor and server room cameras', 'CAT6 data and voice cabling', 'Yearly maintenance contract'],
    desc: 'Concealed wiring and clear desk phones for a working office.'
  },
  {
    title: 'Shops and multi-branch stores',
    icon: Store,
    subtitle: 'Watch every counter from your phone',
    components: ['Clear cameras on the cash counter', 'Live view of all branches for owners', 'Biometric entry to the stockroom', 'Small dome cameras that blend in', 'Routine maintenance visits'],
    desc: 'Cut stock loss and check every outlet from your phone.'
  },
]

export default function SolutionsPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Security System Bundles for Societies, Offices & Shops | OM Communication"
        description="CCTV, EPABX intercom, access control and cabling packages for housing societies, offices, shops and factories in Delhi-NCR, installed by one team."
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
          title="Ready-made system bundles for common sites"
          lede="Cameras, intercoms, access control and cabling planned together for a society, factory, office or shop, so one team installs and maintains all of it."
        />

        {/* Supporting Solutions Visual Banner */}
        <figure className="sol-collage">
          <img
            src={images.preview.collage}
            alt="Collage of OM Communication work: network cabling, AMC maintenance, conduit wiring and building projects"
            style={{ width: '100%', height: 'auto', display: 'block', maxHeight: 420, objectFit: 'cover' }}
            loading="eager"
          />
          <span className="sol-collage-cap sol-collage-cap--left">Conduit wiring</span>
          <span className="sol-collage-cap sol-collage-cap--right">Complete building projects</span>
        </figure>

        {/* Bundles Grid */}
        <div className="sg band-tint ov-band" data-count={bundles.length} style={{ gap: 28, marginBottom: 56 }}>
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
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10 }}>
                    What the bundle includes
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
                Book a site visit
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
            Why use one team for everything
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            <div style={{ background: 'var(--bg-card)', padding: 20, borderRadius: 10, border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 4 }}>15+ years of work</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Security and intercom jobs for homes and businesses across Delhi-NCR.</div>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: 20, borderRadius: 10, border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 4 }}>From survey to AMC</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Site survey, wiring, mounting, IP setup and yearly maintenance.</div>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: 20, borderRadius: 10, border: '1px solid var(--border-color)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 4 }}>Brands we fit</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Hikvision, CP PLUS, Matrix, Matrix Comsec and Panasonic.</div>
            </div>
          </div>
        </div>

        <ClosingCTA
          title="Have a requirement for your site?"
          text="Book a site visit and we will suggest a package that fits your building."
        />
      </div>

      <Footer />
    </div>
  )
}
