import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

const industries = [
  {
    title: 'Housing societies and apartments',
    href: '/industries/residential',
    cta: 'Systems for housing societies',
    photo: images.industries.residential.cctv,
    alt: 'Gate and boundary CCTV at a high-rise housing society',
    desc: 'Cameras, intercom and gate systems for gated societies and multi-tower RWAs.',
    solutions: ['Gate and boundary cameras', 'Riser shaft intercom to every floor', 'Video door phones and boom barriers', 'Society AMC'],
  },
  {
    title: 'Factories and warehouses',
    href: '/industries/factories',
    cta: 'Systems for factories and warehouses',
    photo: images.industries.industrial.factory,
    alt: 'Long-range boundary CCTV camera at a factory',
    desc: 'Boundary cameras, loading bay monitoring and shift-wise biometric attendance.',
    solutions: ['PTZ and long-range night vision', 'Shift-wise biometric attendance', 'Conduit wiring for rough areas', 'Cameras on loading bays and machines'],
  },
  {
    title: 'Offices',
    href: '/industries/offices',
    cta: 'Systems for offices',
    photo: images.industries.commercial.controlRoom,
    alt: 'Security control room in an office building',
    desc: 'Office phones, glass-door access, visitor checks and network cabling.',
    solutions: ['PABX with multi-line extensions', 'Biometric access on glass doors', 'Video check for visitors', 'Server rack and CAT6 wiring'],
  },
  {
    title: 'Shops and retail chains',
    href: '/industries/retail',
    cta: 'Systems for shops and showrooms',
    photo: images.industries.commercial.monitoring,
    alt: 'CCTV monitor showing billing counters across several stores',
    desc: 'Counter cameras, staff attendance and one view of all your stores.',
    solutions: ['Cash counter cameras', 'Phone view of every store', 'Staff attendance and entry control', 'AMC for routine checks'],
  },
  {
    title: 'Schools, colleges and coaching centres',
    href: '/industries/schools',
    cta: 'Systems for schools and institutes',
    photo: images.services.cctv.dome,
    alt: 'Dome CCTV camera for a school corridor',
    desc: 'Campus cameras, gate visitor control, staff attendance and office-to-gate intercom.',
    solutions: ['Gate, corridor and playground cameras', 'Gate intercom and video door phones', 'Staff biometric attendance', 'Computer lab and office cabling'],
  },
]

export default function IndustriesOverviewPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Industries We Secure | OM Communication"
        description="CCTV, intercom and access control for housing societies, factories, offices, shops and schools across Delhi-NCR."
        canonical="/industries"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/' },
            { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://om-communication-portal.hiteshdheer155.workers.dev/industries' }
          ]
        }}
      />
      <Navbar />

      <div className="inner-page">
        <PageHeader
          crumbs={[{ label: "Industries" }]}
          title="The right security setup for the kind of site you run"
          lede="A housing society, a factory and a school each need different cameras, access control and intercoms. Pick yours to see what we usually install."
        />

        <div className="sg ov-grid band-tint ov-band" data-count={industries.length}>
          {industries.map(ind => (
            <article key={ind.title} className="ov-card">
              <img className="ov-img" src={ind.photo} alt={ind.alt} loading="lazy" />
              <div className="ov-body">
                <h2 className="ov-title">{ind.title}</h2>
                <p className="ov-desc">{ind.desc}</p>
                <ul className="ov-list">
                  {ind.solutions.map(sol => (
                    <li key={sol}><CheckCircle2 size={14} aria-hidden="true" />{sol}</li>
                  ))}
                </ul>
                <Link to={ind.href} className="btn-secondary ov-cta">{ind.cta}</Link>
              </div>
            </article>
          ))}
        </div>

        <ClosingCTA
          title="Not sure what your site needs?"
          text="We visit your site anywhere in Delhi-NCR to check cable routes, power and what hardware you need."
        />
      </div>

      <Footer />
    </div>
  )
}
