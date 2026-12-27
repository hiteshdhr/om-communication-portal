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
    title: 'Residential Societies & High-Rise Apartments',
    href: '/industries/residential',
    cta: 'Systems for housing societies',
    photo: images.industries.residential.cctv,
    alt: 'High-rise residential society perimeter CCTV security and intercom wiring',
    desc: 'Complete security and intercom infrastructure for gated complexes, multi-tower RWAs, and condominium towers.',
    solutions: ['Perimeter & Gate CCTV Coverage', 'Multi-Floor Riser Shaft Intercom Networks', 'Video Door Phones & Boom Barrier Integration', 'Long-Term Preventative Society AMC'],
  },
  {
    title: 'Factories, Industrial Plants & Warehouses',
    href: '/industries/factories',
    cta: 'Systems for factories and warehouses',
    photo: images.industries.industrial.factory,
    alt: 'Industrial manufacturing factory long-range perimeter CCTV monitoring',
    desc: 'Heavy-duty surveillance, perimeter breach detection, loading bay monitoring, and shift-based biometric attendance.',
    solutions: ['Industrial PTZ & Long-Range Night Vision', 'Shift-Based Biometric Access & Attendance', 'Conduit Wiring for Demanding Areas', 'Loading Bay & Machinery Monitoring'],
  },
  {
    title: 'Commercial & Corporate Offices',
    href: '/industries/offices',
    cta: 'Systems for offices',
    photo: images.industries.commercial.controlRoom,
    alt: 'Modern corporate office facility central security control room',
    desc: 'Integrated office communication, biometric glass-door entry, visitor screening, and structured network cabling.',
    solutions: ['Executive PABX & Multi-Line Extension Setup', 'Biometric Access on Glass Doors', 'Visitor Screening & Video Verification', 'Server Rack & Structured CAT6 Wiring'],
  },
  {
    title: 'Retail Chains & Commercial Outlets',
    href: '/industries/retail',
    cta: 'Systems for shops and showrooms',
    photo: images.industries.commercial.monitoring,
    alt: 'Multi-store retail chain centralized CCTV surveillance and transaction monitoring',
    desc: 'Loss prevention surveillance, cash counter monitoring, employee attendance logging, and multi-store central view.',
    solutions: ['Cash Counter & POS Detail CCTV', 'Multi-Store Remote Monitoring Feeds', 'Staff Attendance & Store Entry Control', 'Preventative Maintenance AMC Support'],
  },
  {
    title: 'Schools, Colleges & Coaching Institutes',
    href: '/industries/schools',
    cta: 'Systems for schools and institutes',
    photo: images.services.cctv.dome,
    alt: 'Dome CCTV camera for indoor school corridor surveillance',
    desc: 'Campus surveillance, gate visitor control, staff attendance, and intercom between the office, staff rooms, and gate.',
    solutions: ['Gate, Corridor & Playground CCTV', 'Gate Visitor Intercom & Video Door Phones', 'Staff Biometric Attendance', 'Computer Lab & Office Network Cabling'],
  },
]

export default function IndustriesOverviewPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="Industries We Secure | OM Communication"
        description="Tailored security and communication infrastructure solutions for residential societies, manufacturing factories, corporate offices, and retail chains across Delhi-NCR."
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

        <div className="sg ov-grid" data-count={industries.length}>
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
          text="Our engineers visit your facility anywhere in Delhi-NCR to check cable routes, power supply and hardware scope."
        />
      </div>

      <Footer />
    </div>
  )
}
