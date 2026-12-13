import { Link, Navigate, useParams } from 'react-router-dom'
import { CheckCircle2, ChevronRight, PhoneCall, MapPin } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import SEO from '../../components/SEO'
import Breadcrumbs from '../../components/Breadcrumbs'
import { SERVICE_AREAS, findServiceArea } from '../../data/serviceAreas'

const SERVICES = [
  { label: 'CCTV Camera Installation', detail: 'HD and IP cameras, NVR/DVR setup, and mobile viewing.', href: '/services/cctv' },
  { label: 'EPABX & Intercom Systems', detail: 'Office PABX, society intercom, and line rewiring.', href: '/services/epabx' },
  { label: 'Video Door Phones', detail: 'Door and gate video calling for homes and flats.', href: '/services/vdp' },
  { label: 'Biometric & Access Control', detail: 'Fingerprint, face and RFID attendance and door access.', href: '/services/biometrics' },
  { label: 'Networking & Structured Cabling', detail: 'CAT6 cabling, racks, patch panels, and Wi-Fi points.', href: '/services/networking' },
  { label: 'Annual Maintenance (AMC)', detail: 'Scheduled check-ups and priority breakdown support.', href: '/services/amc' },
]

const sectionTitle = { fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 18px', letterSpacing: '-0.01em' }

function buildSchema(area, origin) {
  const url = `${origin}/cctv-installation/${area.slug}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'CCTV, EPABX and security system installation',
      provider: { '@type': 'Organization', name: 'Om Communication Work', telephone: '+91-7217715296' },
      areaServed: { '@type': 'City', name: area.name },
      url,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: `CCTV Installation in ${area.name}`, item: url },
      ],
    },
  ]
}

function LinkCard({ href, label, detail }) {
  return (
    <Link
      to={href}
      style={{ display: 'block', padding: 20, borderRadius: 12, border: '1px solid var(--border-light)', background: 'var(--bg-card)', textDecoration: 'none' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 6 }}>
        {label}
        <ChevronRight size={16} color="var(--red-primary)" style={{ flexShrink: 0 }} />
      </div>
      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{detail}</div>
    </Link>
  )
}

export default function CityPage() {
  const { city } = useParams()
  const area = findServiceArea(city)

  if (!area) return <Navigate to="/get-help" replace />

  const otherAreas = SERVICE_AREAS.filter(a => a.slug !== area.slug)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title={`CCTV Installation in ${area.name} | EPABX, Intercom & Biometric | Om Communication Work`}
        description={`CCTV camera installation, EPABX and intercom, video door phones, biometric access and AMC in ${area.name}, ${area.region}. Request a callback from Om Communication Work.`}
        canonical={`/cctv-installation/${area.slug}`}
        schema={buildSchema(area, window.location.origin)}
      />
      <Navbar />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '110px 20px 80px' }}>
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: `CCTV Installation in ${area.name}` }]} />

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--red-primary)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
          <MapPin size={14} /> {area.name}, {area.region}
        </div>
        <h1 style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.6rem)', fontWeight: 800, margin: 0, letterSpacing: '-0.02em', lineHeight: 1.15, maxWidth: 760 }}>
          CCTV, EPABX &amp; Security System Installation in {area.name}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 14, fontSize: '1.02rem', maxWidth: 720, lineHeight: 1.65 }}>
          {area.intro}
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '24px 0 56px' }}>
          <Link to="/get-help" className="btn-primary" style={{ padding: '12px 24px' }}>
            Get Instant Callback <ChevronRight size={16} />
          </Link>
          <a href="tel:+917217715296" className="btn-secondary" style={{ padding: '12px 22px' }}>
            <PhoneCall size={15} /> Call +91 72177 15296
          </a>
        </div>

        <section style={{ marginBottom: 56 }}>
          <h2 style={sectionTitle}>Sites we work on in {area.name}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {area.siteTypes.map(site => (
              <LinkCard key={site.label} href={site.href} label={site.label} detail={site.detail} />
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 56 }}>
          <h2 style={sectionTitle}>Services available in {area.name}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {SERVICES.map(s => (
              <LinkCard key={s.href} href={s.href} label={s.label} detail={s.detail} />
            ))}
          </div>
        </section>

        {area.project && (
          <section style={{ marginBottom: 56, padding: 28, borderRadius: 14, background: 'var(--bg-surface)', border: '1px solid var(--border-light)' }}>
            <div style={{ color: 'var(--red-primary)', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
              Completed project in {area.name}
            </div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '0 0 10px' }}>{area.project.title}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, margin: '0 0 14px', maxWidth: 760 }}>
              {area.project.summary}
            </p>
            <Link to="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--red-primary)', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none' }}>
              See all projects <ChevronRight size={14} />
            </Link>
          </section>
        )}

        <section style={{ marginBottom: 56 }}>
          <h2 style={sectionTitle}>How a booking works</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 720 }}>
            {[
              'Share your requirement through the callback form or by phone.',
              'Our team calls you to understand the site and, where needed, plans a site visit.',
              'You receive a quotation before any work starts.',
            ].map(step => (
              <div key={step} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                <CheckCircle2 size={17} color="var(--red-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 56 }}>
          <h2 style={sectionTitle}>Other areas we serve</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {otherAreas.map(a => (
              <Link
                key={a.slug}
                to={`/cctv-installation/${a.slug}`}
                style={{ padding: '7px 16px', borderRadius: 20, fontSize: '0.86rem', fontWeight: 600, background: 'var(--bg-surface)', border: '1px solid var(--border-light)', color: 'var(--text-secondary)', textDecoration: 'none' }}
              >
                {a.name}
              </Link>
            ))}
          </div>
        </section>

        <div style={{ background: 'var(--bg-blush)', border: '1px solid var(--border-red)', borderRadius: 14, padding: 36, textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 10px' }}>Need a security system in {area.name}?</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto 22px', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Tell us your site type and requirement. Our team will call you back.
          </p>
          <Link to="/get-help" className="btn-primary" style={{ padding: '12px 28px' }}>
            Get Instant Callback <ChevronRight size={16} />
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  )
}
