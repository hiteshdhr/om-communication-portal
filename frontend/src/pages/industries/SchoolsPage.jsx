import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronRight, PhoneCall } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import SEO from '../../components/SEO'
import Breadcrumbs from '../../components/Breadcrumbs'
import { images } from '../../assets/imageMap'

const CHALLENGES = [
  'Blind spots in corridors, stairwells, playgrounds, and the school gate at dispersal time.',
  'No record of who entered the campus or picked up a student.',
  'Manual staff attendance registers that are slow to check and easy to dispute.',
  'Old intercom lines between the office, staff room, and gate that no longer work.',
]

const SOLUTIONS = [
  { label: 'Campus CCTV coverage', detail: 'Cameras for gates, corridors, stairwells, labs, and playgrounds, recorded on an NVR with phone viewing for management.', href: '/services/cctv' },
  { label: 'Gate visitor control', detail: 'Video door phones and intercom at the gate so the guard can confirm visitors with the office.', href: '/services/vdp' },
  { label: 'Staff biometric attendance', detail: 'Fingerprint or face attendance terminals with reports the admin office can export.', href: '/services/biometrics' },
  { label: 'Campus intercom & EPABX', detail: 'Extensions for the principal, office, staff rooms, and gate on one system.', href: '/services/epabx' },
  { label: 'Network cabling for labs', detail: 'CAT6 cabling and racks for computer labs, smart classrooms, and the office.', href: '/services/networking' },
  { label: 'Annual maintenance', detail: 'Scheduled checks before each term so cameras and recorders keep working.', href: '/services/amc' },
]

export default function SchoolsPage() {
  const origin = window.location.origin

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="CCTV & Security Systems for Schools and Colleges in Delhi-NCR | OM Communication"
        description="Campus CCTV, gate visitor control, staff biometric attendance, intercom and network cabling for schools, colleges and coaching institutes across Delhi-NCR."
        canonical="/industries/schools"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Industries', item: `${origin}/industries` },
            { '@type': 'ListItem', position: 3, name: 'Schools & Colleges', item: `${origin}/industries/schools` },
          ],
        }}
      />
      <Navbar />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '110px 24px 80px' }}>
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Industries', path: '/industries' }, { label: 'Schools & Colleges' }]} />

        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 40 }}>
          <div style={{ color: 'var(--red-primary)', fontWeight: 700, fontSize: '0.8125rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>
            Education Campuses
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3rem)', fontWeight: 800, margin: 0, letterSpacing: '-0.02em' }}>
            Schools, Colleges &amp; Coaching Institutes
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 12, fontSize: '1.05rem', maxWidth: 760, lineHeight: 1.65 }}>
            Campus surveillance, gate visitor control, staff attendance, and internal communication for schools and educational institutes across Delhi-NCR.
          </p>
        </motion.div>

        <div style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border-light)', marginBottom: 48, position: 'relative', background: '#17191D', height: 320 }}>
          <img
            src={images.services.cctv.dome}
            alt="Dome CCTV camera installed on a ceiling for indoor campus corridor surveillance"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
            loading="eager"
          />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(23,25,29,0.45)' }} />
          <div style={{ position: 'absolute', bottom: 24, left: 28, right: 28 }}>
            <div style={{ color: 'var(--text-on-dark)', fontWeight: 800, fontSize: '1.25rem', marginBottom: 4 }}>
              Safer campuses, from the gate to the classroom
            </div>
            <div style={{ color: 'var(--text-on-dark-sub)', fontSize: '0.875rem' }}>
              CCTV, visitor intercom, biometric attendance, and campus networking
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--bg-surface)', borderRadius: 14, padding: 32, border: '1px solid var(--border-light)', marginBottom: 48 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 16, letterSpacing: '-0.01em' }}>
            Common problems on school campuses
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
            {CHALLENGES.map(item => <div key={item}>• {item}</div>)}
          </div>
        </div>

        <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 18, letterSpacing: '-0.01em' }}>
          What we set up for schools
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16, marginBottom: 48 }}>
          {SOLUTIONS.map(s => (
            <Link key={s.label} to={s.href} style={{ display: 'block', padding: 22, borderRadius: 12, border: '1px solid var(--border-color)', background: 'var(--bg-card)', textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: 6 }}>
                <CheckCircle2 size={16} color="var(--red-primary)" style={{ flexShrink: 0 }} />
                {s.label}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{s.detail}</div>
            </Link>
          ))}
        </div>

        <div style={{ background: 'var(--bg-blush)', border: '1px solid var(--border-red)', borderRadius: 14, padding: 40, textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 800, marginBottom: 10 }}>
            Plan a campus security survey
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 540, margin: '0 auto 24px', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Our team will review your campus layout, gates, and existing equipment, then share a quotation.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/get-help" className="btn-primary" style={{ padding: '12px 28px' }}>
              Get Instant Callback <ChevronRight size={16} />
            </Link>
            <a href="tel:+917217715296" className="btn-secondary" style={{ padding: '12px 24px' }}>
              <PhoneCall size={15} /> Call +91 72177 15296
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
