import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVICE_AREAS } from '../data/serviceAreas'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Cctv, Check, CheckCircle2, ChevronRight, FingerprintPattern, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'

const SPACE_OPTIONS = [
  { id: 'home', label: 'Home / Small Office' },
  { id: 'business', label: 'Business / Society / School / Factory' },
]

const SYSTEM_OPTIONS = [
  { id: 'cctv', label: 'CCTV Surveillance', service: 'CCTV Surveillance', icon: Cctv, hint: 'IP, HD, Dome & Night-Vision Cameras' },
  { id: 'biometric', label: 'Biometric / Access Control', service: 'Biometric Access Control', icon: FingerprintPattern, hint: 'Face, Fingerprint & Door Locks' },
  { id: 'epabx', label: 'EPABX / Intercom', service: 'EPABX & Telecom', icon: PhoneCall, hint: 'Office Extensions & Society Intercoms' },
  { id: 'complete', label: 'Complete Security Setup', service: 'Complete Security Setup', icon: ShieldCheck, hint: 'Full Site Survey & Multi-System Install' },
]

const REQ_OPTIONS = [
  { id: 'install', label: 'New Installation', prefix: '[Installation Request]' },
  { id: 'repair', label: 'Repair / Fault Fix', prefix: '[Repair / Fault Fix]' },
  { id: 'upgrade', label: 'Add / Upgrade', prefix: '[Addition / Upgrade Request]' },
  { id: 'amc', label: 'Annual Maintenance (AMC)', prefix: '[Maintenance / AMC Enquiry]' },
]

const FAQS = [
  {
    q: 'How quickly can OM Communication Works install a CCTV system in Delhi-NCR?',
    a: 'Most residential and small office installations are completed within 1–2 working days. Larger commercial or multi-site projects may take 3–7 days depending on scope. Contact us for a site-specific timeline.',
  },
  {
    q: 'Do you offer AMC plans for CCTV and EPABX systems?',
    a: 'Yes. We offer comprehensive AMC plans covering preventive maintenance visits, priority support calls, and discounted parts replacement for CCTV, EPABX, biometric, and networking systems.',
  },
  {
    q: 'What areas in Delhi-NCR do you serve?',
    a: 'We serve all of Delhi, including East Delhi and Shahdara, along with Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
  },
  {
    q: 'Can you service systems installed by another company?',
    a: 'Yes. We can service, repair, and maintain most standard CCTV, EPABX, biometric, and networking systems regardless of the original installer. We assess the system during the first visit.',
  },
  {
    q: 'What does a new CCTV installation typically cost?',
    a: 'Cost depends on the number of cameras, camera type, recording storage, and site conditions. Share your requirement through the form above and we will prepare a quotation for your site.',
  },
]

const WA_NUMBER = '917217715296'

function StepLabel({ id, title, done }) {
  return (
    <div id={id} className={`gf-step-label${done ? ' is-done' : ''}`}>
      <span className="gf-step-dot" aria-hidden="true">
        {done && <Check size={10} strokeWidth={3.5} />}
      </span>
      {title}
    </div>
  )
}

function PillGroup({ id, title, options, value, onChange }) {
  return (
    <div role="group" aria-labelledby={id}>
      <StepLabel id={id} title={title} done={Boolean(value)} />
      <div className="gf-pill-row">
        {options.map(opt => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={value === opt.id}
            className="gf-pill"
            onClick={() => onChange(value === opt.id ? null : opt.id)}
          >
            <span className="gf-pill-check" aria-hidden="true">
              <Check size={12} strokeWidth={3} />
            </span>
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

// Step 2: a 2x2 grid of equal-height cards, each with an icon and one line of detail.
function SystemCards({ id, title, value, onChange }) {
  return (
    <div role="group" aria-labelledby={id}>
      <StepLabel id={id} title={title} done={Boolean(value)} />
      <div className="gf-card-grid">
        {SYSTEM_OPTIONS.map(opt => (
          <button
            key={opt.id}
            type="button"
            aria-pressed={value === opt.id}
            className="gf-card"
            onClick={() => onChange(value === opt.id ? null : opt.id)}
          >
            <span className="gf-card-icon" aria-hidden="true"><opt.icon size={18} /></span>
            <span className="gf-card-text">
              <span className="gf-card-title">{opt.label}</span>
              <span className="gf-card-hint">{opt.hint}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function SelectorPanel({ space, system, req, setSpace, setSystem, setReq }) {
  return (
    <div className="gf-steps">
      <PillGroup id="gf-step-space" title="Step 1 — Your Space" options={SPACE_OPTIONS} value={space} onChange={setSpace} />
      <SystemCards id="gf-step-system" title="Step 2 — System Needed" value={system} onChange={setSystem} />
      <PillGroup id="gf-step-req" title="Step 3 — Requirement" options={REQ_OPTIONS} value={req} onChange={setReq} />
    </div>
  )
}

function QuoteTag({ space, system, req }) {
  const reduceMotion = useReducedMotion()
  const tags = [
    SPACE_OPTIONS.find(o => o.id === space)?.label,
    SYSTEM_OPTIONS.find(o => o.id === system)?.label,
    REQ_OPTIONS.find(o => o.id === req)?.label,
  ].filter(Boolean)
  const chipMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, scale: 0.85 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.85 } }

  return (
    <div className={`gf-quote-tag${tags.length ? ' has-tags' : ''}`} aria-live="polite">
      <div className="gf-quote-tag-title">{tags.length ? 'Quote for' : 'Your selection'}</div>
      {!tags.length && (
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Pick options on the left, or just fill in your details.
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <AnimatePresence initial={false}>
          {tags.map(t => (
            <motion.span key={t} className="gf-chip" layout={!reduceMotion} transition={{ duration: 0.18, ease: 'easeOut' }} {...chipMotion}>
              {t}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

function LeadForm({ space, system, req }) {
  const [form, setForm] = useState({ name: '', phone: '', area: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const spaceOpt = SPACE_OPTIONS.find(o => o.id === space)
  const sysOpt = SYSTEM_OPTIONS.find(o => o.id === system)
  const reqOpt = REQ_OPTIONS.find(o => o.id === req)
  const tags = [spaceOpt?.label, sysOpt?.label, reqOpt?.label].filter(Boolean)

  const waText = encodeURIComponent(
    `Hi OM Communication Works,\n\nI need: ${tags.join(' · ') || 'Security service'}\nArea: ${form.area || 'Delhi-NCR'}\nName: ${form.name || '(not filled)'}\n\nPlease call me back.`
  )

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Please fill in your name and phone number.')
      return
    }
    setLoading(true)
    try {
      const servicesRequired = sysOpt ? [sysOpt.service] : []
      const prefix = reqOpt?.prefix || '[Installation Request]'
      const summary = tags.join(' · ')
      await api.post('/leads', {
        clientName: form.name.trim(),
        phone: form.phone.trim(),
        facilityType: space === 'home' ? 'Residential / Home' : space === 'business' ? 'Commercial / Business' : '',
        servicesRequired,
        message: `${prefix} ${summary}${form.area ? ` — ${form.area}` : ''}`,
      })
      setSubmitted(true)
    } catch {
      toast.error('Could not submit. Please call us at +91 72177 15296.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div style={{ padding: '32px 24px', textAlign: 'center' }}>
        <CheckCircle2 size={40} color="var(--red-primary)" style={{ marginBottom: 12 }} />
        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: 8 }}>
          We'll call you back shortly!
        </div>
        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Our team will contact you on the number you shared during business hours.
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="gf-form">
      <QuoteTag space={space} system={system} req={req} />

      <div>
        <label htmlFor="gf-name" className="gf-label">Full name *</label>
        <input
          id="gf-name"
          className="form-input"
          type="text"
          autoComplete="name"
          placeholder="e.g. Rahul Sharma"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          required
        />
      </div>
      <div>
        <label htmlFor="gf-phone" className="gf-label">Phone / WhatsApp number *</label>
        <input
          id="gf-phone"
          className="form-input"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="e.g. 98xxxxxx10"
          value={form.phone}
          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
          required
        />
      </div>
      <div>
        <label htmlFor="gf-area" className="gf-label">Area / city in Delhi-NCR</label>
        <input
          id="gf-area"
          className="form-input"
          type="text"
          autoComplete="address-level2"
          placeholder="e.g. Sector 62, Noida"
          value={form.area}
          onChange={e => setForm(f => ({ ...f, area: e.target.value }))}
        />
      </div>

      <button type="submit" className="btn-primary gf-submit" disabled={loading}>
        {loading ? 'Submitting…' : 'Get Instant Callback'}
        {!loading && <ChevronRight size={16} />}
      </button>

      <a className="gf-wa-btn" href={`https://wa.me/${WA_NUMBER}?text=${waText}`} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={16} /> Chat on WhatsApp
      </a>

      <p className="gf-form-note">No spam. We only contact you about your enquiry.</p>
    </form>
  )
}

function FaqAccordion() {
  const [open, setOpen] = useState(null)

  const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  })

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {FAQS.map((faq, i) => (
          <details
            key={faq.q}
            open={open === i}
            onToggle={e => {
              const isOpen = e.currentTarget.open
              setOpen(cur => (isOpen ? i : cur === i ? null : cur))
            }}
            className="gf-faq"
            style={{ borderRadius: 8, border: '1px solid var(--border-light)', overflow: 'hidden', background: 'var(--bg-card)' }}
          >
            <summary
              style={{
                listStyle: 'none',
                padding: '14px 18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 12,
                fontWeight: 700,
                fontSize: '0.88rem',
                color: 'var(--text-primary)',
                lineHeight: 1.4,
              }}
            >
              <h3 style={{ font: 'inherit', margin: 0 }}>{faq.q}</h3>
              <ChevronRight
                size={16}
                style={{ flexShrink: 0, marginTop: 2, transform: open === i ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s', color: 'var(--text-muted)' }}
              />
            </summary>
            <p style={{ margin: 0, padding: '12px 18px 16px', background: 'var(--bg-surface)', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  )
}

const SOLUTIONS = [
  {
    title: 'CCTV Camera Installation in Delhi-NCR',
    body: 'We supply, install and service IP and HD CCTV systems: dome and bullet cameras, night-vision cameras for gates and parking, DVR and NVR recording, and live viewing on your phone. Every job starts with a site visit so camera positions, cabling routes and storage are planned before work begins.',
    to: '/services/cctv',
    link: 'CCTV surveillance services',
  },
  {
    title: 'Biometric Attendance & Access Control',
    body: 'Face and fingerprint attendance machines, RFID card readers and electronic door locks for offices, factories and society gates. We set up the door hardware, the attendance software and staff enrolment, and connect it with your existing door or boom barrier where possible.',
    to: '/services/biometrics',
    link: 'Biometric and access control systems',
  },
  {
    title: 'EPABX & Intercom Systems',
    body: 'Office EPABX with extensions for every desk, reception consoles and call transfer, plus intercom networks that connect flats, guard rooms and society offices. We install new systems, extend existing ones and repair faulty lines and exchanges.',
    to: '/services/epabx',
    link: 'EPABX and intercom solutions',
  },
]

const SITE_TYPES = [
  {
    title: 'Homes & Apartments',
    body: 'Gate, parking and staircase cameras, video door phones and smart door locks, with viewing on your mobile.',
    to: '/industries/residential',
    link: 'Residential security',
  },
  {
    title: 'Offices',
    body: 'Reception and floor cameras, biometric attendance, door access control, EPABX extensions and network cabling.',
    to: '/industries/offices',
    link: 'Office solutions',
  },
  {
    title: 'Factories & Warehouses',
    body: 'Perimeter and shop-floor cameras, night-vision coverage of gates and loading bays, and shift attendance terminals.',
    to: '/industries/factories',
    link: 'Factory solutions',
  },
  {
    title: 'Housing Societies',
    body: 'Gate, perimeter and basement CCTV with a guard-room monitor, plus intercom between flats and the main gate.',
    to: '/industries/residential',
    link: 'Society security',
  },
]

const MORE_LINKS = [
  { to: '/services/vdp', label: 'Video Door Phones' },
  { to: '/services/networking', label: 'Networking & Structured Cabling' },
  { to: '/services/amc', label: 'Annual Maintenance (AMC)' },
  { to: '/services', label: 'All Services' },
  { to: '/projects', label: 'Completed Projects' },
]

function InfoCards({ items, heading: Heading }) {
  return (
    <div className="gf-seo-grid">
      {items.map(item => (
        <article key={item.title} className="gf-seo-card">
          <Heading>{item.title}</Heading>
          <p>{item.body}</p>
          <Link to={item.to}>{item.link} <ChevronRight size={14} aria-hidden="true" /></Link>
        </article>
      ))}
    </div>
  )
}

function CoverageSection() {
  return (
    <div className="gf-seo-block">
      <h2>Areas We Cover in Delhi-NCR</h2>
      <p className="gf-seo-lead">
        We take bookings across Delhi, including East Delhi and Shahdara, and in Noida, Gurugram, Ghaziabad and Faridabad. Pick your city to see the work we do there.
      </p>
      <div className="gf-link-row">
        {SERVICE_AREAS.map(area => (
          <Link key={area.slug} to={`/cctv-installation/${area.slug}`}>CCTV Installation in {area.name}</Link>
        ))}
      </div>
      <h3>More from OM Communication Works</h3>
      <div className="gf-link-row">
        {MORE_LINKS.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
      </div>
    </div>
  )
}

function SeoContent() {
  return (
    <section className="gf-seo">
      <h2 className="gf-seo-title">CCTV, Biometric &amp; EPABX Solutions for Homes and Businesses in Delhi-NCR</h2>
      <p className="gf-seo-lead">
        OM Communication Works has been installing and maintaining CCTV, EPABX, biometric access control, and structured cabling systems across Delhi, Noida, Gurugram, Ghaziabad, and Faridabad for over 15 years. Our technicians handle residential, commercial, and industrial sites.
      </p>
      <InfoCards items={SOLUTIONS} heading="h2" />

      <div className="gf-seo-block">
        <h2>Security Systems for Homes, Offices, Factories &amp; Societies</h2>
        <InfoCards items={SITE_TYPES} heading="h3" />
      </div>

      <CoverageSection />

      <div className="gf-seo-block">
        <h2>Frequently Asked Questions</h2>
        <FaqAccordion />
      </div>
    </section>
  )
}

const TRUST_ITEMS = [
  { label: '15+ Years Experience' },
  { label: 'Serving All of Delhi-NCR' },
  { label: 'Homes & Businesses' },
]

export default function GetHelpPage() {
  // The most common request is pre-selected so the summary is never empty.
  const [space, setSpace] = useState('home')
  const [system, setSystem] = useState('cctv')
  const [req, setReq] = useState('install')

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="CCTV, EPABX & Security Installation in Delhi-NCR | OM Communication Works"
        description="Book CCTV installation, EPABX system, biometric access control, or security maintenance in Delhi, Noida, Gurugram & NCR. Get a free callback in 30 minutes."
        canonical="/get-help"
      />
      <Navbar />

      <div className="gf-page">
        <div className="gf-layout">
          <div style={{ minWidth: 0 }}>
            <div className="eyebrow gf-eyebrow">Book a Service</div>
            <h1 className="gf-h1">
              CCTV, EPABX &amp; Security System Services in Delhi-NCR
            </h1>

            <div className="gf-trust-row">
              {TRUST_ITEMS.map(t => (
                <span key={t.label} style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--red-primary)', background: 'var(--bg-blush)', border: '1px solid var(--border-red)', borderRadius: 4, padding: '3px 9px' }}>
                  {t.label}
                </span>
              ))}
            </div>

            <p className="gf-intro">
              Tell us what you need and our team will call you back.
            </p>

            <SelectorPanel
              space={space}
              system={system}
              req={req}
              setSpace={setSpace}
              setSystem={setSystem}
              setReq={setReq}
            />
          </div>

          <div className="gf-form-col" id="gf-form-card">
            <div className="gf-form-card">
              <h2 style={{ fontWeight: 800, fontSize: '1.05rem', margin: '0 0 4px' }}>
                Get Instant Callback
              </h2>
              <div className="gf-form-sub">
                or call us directly:{' '}
                <a href="tel:+917217715296" style={{ color: 'var(--red-primary)', fontWeight: 700, textDecoration: 'none' }}>
                  +91 72177 15296
                </a>
              </div>
              <LeadForm space={space} system={system} req={req} />
            </div>
          </div>
        </div>

        <SeoContent />
      </div>

      <Footer />
    </div>
  )
}
