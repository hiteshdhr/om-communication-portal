import { CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import ProcessTimeline from '../components/ProcessTimeline'
import { images } from '../assets/imageMap'

const STANDARDS = [
  "Concealed conduit everywhere, with no loose hanging wires",
  "Every cable numbered and tagged, so future repairs are quick",
  "Surge-protected power supplies with inverter battery backup",
  "Weatherproof IP66 junction boxes for every outdoor point",
]

export default function InstallationPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Turnkey Installation & Project Execution Process | OM Communication"
        description="The six steps OM Communication follows on every CCTV, intercom and cabling job in Delhi-NCR, from site survey and conduit work to testing and handover."
        canonical="/installation"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/' },
            { '@type': 'ListItem', position: 2, name: 'Installation Standards', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/installation' }
          ]
        }}
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: "Installation Standards" }]}
          title="How we install your security and phone systems"
          lede="Every job follows the same six steps, from the first site visit to handover, so the wiring is neat and the system keeps working."
        />

        {/* Hero Visual */}
        <div style={{
          borderRadius: 16,
          overflow: 'hidden',
          border: '1px solid var(--border-light)',
          marginBottom: 48,
          position: 'relative',
          background: '#17191D',
          height: 340,
        }}>
          <img
            src={images.services.cabling.rackTech}
            alt="OM Communication systems technician performing structured network rack cabling and termination"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%', opacity: 0.85 }}
            loading="eager"
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(23,25,29,0.92) 0%, rgba(23,25,29,0.30) 60%, transparent 100%)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: 24,
            left: 28,
            right: 28,
          }}>
            <div style={{ color: 'var(--text-on-dark)', fontWeight: 800, fontSize: '1.25rem', marginBottom: 4 }}>
              Neat wiring you can trace later
            </div>
            <div style={{ color: 'var(--text-on-dark-sub)', fontSize: '0.875rem' }}>
              ISI-marked conduit, tidy racks and labelled cable ends
            </div>
          </div>
        </div>

        <div className="band-tint ov-band" style={{ marginBottom: 56 }}>
          <ProcessTimeline bare detailed headingId="install-process" title="The six steps" intro={null} />
        </div>

        <section aria-labelledby="install-standards" style={{ marginBottom: 56 }}>
          <h2 id="install-standards" className="pt-title" style={{ marginBottom: 20 }}>What we hold every site to</h2>
          <ul className="sg sp-checks" data-count={STANDARDS.length}>
            {STANDARDS.map(rule => (
              <li key={rule}><CheckCircle2 size={16} aria-hidden="true" />{rule}</li>
            ))}
          </ul>
        </section>

        <ClosingCTA
          title="Planning an installation?"
          text="We will visit to check conduit routes and power at your property."
        />
      </div>

      <Footer />
    </div>
  )
}
