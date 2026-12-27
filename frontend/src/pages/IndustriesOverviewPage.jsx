import { Link } from 'react-router-dom'
import { Building2, Factory, Home, ShoppingBag, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'
import PageHeader from '../components/PageHeader'
import ClosingCTA from '../components/ClosingCTA'
import { images } from '../assets/imageMap'

const industries = [
  {
    icon: Home,
    title: 'Residential Societies & High-Rise Apartments',
    href: '/industries/residential',
    photo: images.industries.residential.cctv,
    alt: 'High-rise residential society perimeter CCTV security and intercom wiring',
    desc: 'Complete security and intercom infrastructure for gated complexes, multi-tower RWAs, and condominium towers.',
    solutions: ['Perimeter & Gate CCTV Coverage', 'Multi-Floor Riser Shaft Intercom Networks', 'Video Door Phones & Boom Barrier Integration', 'Long-Term Preventative Society AMC'],
  },
  {
    icon: Factory,
    title: 'Factories, Industrial Plants & Warehouses',
    href: '/industries/factories',
    photo: images.industries.industrial.factory,
    alt: 'Industrial manufacturing factory long-range perimeter CCTV monitoring',
    desc: 'Heavy-duty surveillance, perimeter breach detection, loading bay monitoring, and shift-based biometric attendance.',
    solutions: ['Industrial PTZ & Long-Range Night Vision', 'Shift-Based Biometric Access & Attendance', 'Conduit Wiring for Demanding Areas', 'Loading Bay & Machinery Monitoring'],
  },
  {
    icon: Building2,
    title: 'Commercial & Corporate Offices',
    href: '/industries/offices',
    photo: images.industries.commercial.controlRoom,
    alt: 'Modern corporate office facility central security control room',
    desc: 'Integrated office communication, biometric glass-door entry, visitor screening, and structured network cabling.',
    solutions: ['Executive PABX & Multi-Line Extension Setup', 'Biometric Access on Glass Doors', 'Visitor Screening & Video Verification', 'Server Rack & Structured CAT6 Wiring'],
  },
  {
    icon: ShoppingBag,
    title: 'Retail Chains & Commercial Outlets',
    href: '/industries/retail',
    photo: images.industries.commercial.monitoring,
    alt: 'Multi-store retail chain centralized CCTV surveillance and transaction monitoring',
    desc: 'Loss prevention surveillance, cash counter monitoring, employee attendance logging, and multi-store central view.',
    solutions: ['Cash Counter & POS Detail CCTV', 'Multi-Store Remote Monitoring Feeds', 'Staff Attendance & Store Entry Control', 'Preventative Maintenance AMC Support'],
  },
  {
    icon: GraduationCap,
    title: 'Schools, Colleges & Coaching Institutes',
    href: '/industries/schools',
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
          title="Industry-Specific Security Engineering"
          lede="Tailored surveillance, access control, and intercom configurations designed for the specific operational demands of factories, offices, residential RWAs, and retail chains."
        />

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28, marginBottom: 56 }}>
          {industries.map(ind => (
            <div
              key={ind.title}
              style={{
                background: 'var(--bg-card)',
                borderRadius: 14,
                border: '1px solid var(--border-color)',
                boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.2s ease'
              }}
            >
              {/* Card Image Banner */}
              <div style={{ position: 'relative', height: 190, overflow: 'hidden' }}>
                <img
                  src={ind.photo}
                  alt={ind.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                  loading="lazy"
                />
              </div>

              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    color: 'var(--red-primary)', fontWeight: 700, fontSize: '0.8125rem', marginBottom: 8
                  }}>
                    <ind.icon size={16} /> Industry Sector
                  </div>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 10, letterSpacing: '-0.01em' }}>
                    {ind.title}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 18 }}>
                    {ind.desc}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                    {ind.solutions.map(sol => (
                      <div key={sol} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                        <CheckCircle2 size={14} color="var(--red-primary)" style={{ flexShrink: 0 }} />
                        <span>{sol}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to={ind.href}
                  className="btn-secondary"
                  style={{ justifyContent: 'center', width: '100%', padding: '10px 16px' }}
                >
                  Explore Sector Solutions <ArrowRight size={14} />
                </Link>
              </div>
            </div>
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
