import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVICE_AREAS } from '../data/serviceAreas'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, Building, Building2, Cctv, Check, CheckCircle2, ChevronRight, ClipboardCheck, Factory,
  FileText, FingerprintPattern, House, MapPin, MessageCircle, Phone, PhoneCall, ShieldCheck, Wrench, Zap,
} from 'lucide-react'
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
          Site visit requested
        </div>
        <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Our team will call you on the number you shared to fix a time, during business hours.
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
        {loading ? 'Submitting…' : 'Book a site visit'}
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
    icon: Cctv,
    title: 'CCTV Camera Installation in Delhi-NCR',
    summary: 'IP and HD camera systems for homes, shops, offices and factories.',
    points: ['IP & HD Night-Vision Cameras', 'Mobile Live View & NVR Setup', 'Free Site Survey & Wiring Plan'],
    to: '/services/cctv',
    link: 'CCTV surveillance services',
  },
  {
    icon: FingerprintPattern,
    title: 'Biometric Attendance & Access Control',
    summary: 'Attendance and door access for offices, factories and society gates.',
    points: ['Face & Fingerprint Attendance', 'RFID Cards & Electronic Door Locks', 'Software Setup & Staff Enrolment'],
    to: '/services/biometrics',
    link: 'Biometric and access control systems',
  },
  {
    icon: PhoneCall,
    title: 'EPABX & Intercom Systems',
    summary: 'Office phone extensions and society intercoms, installed and repaired.',
    points: ['Desk Extensions & Reception Console', 'Flat-to-Gate Society Intercom', 'Line Repair & System Expansion'],
    to: '/services/epabx',
    link: 'EPABX and intercom solutions',
  },
]

const STEPS = [
  { icon: ClipboardCheck, title: 'Free Site Survey', text: 'We visit, measure and note what you need.' },
  { icon: FileText, title: 'Transparent Quote', text: 'Itemised pricing with GST. No hidden charges.' },
  { icon: Wrench, title: 'Same-Day Clean Installation', text: 'Neat wiring, tested and handed over.' },
]

const SITE_TYPES = [
  { icon: House, title: 'Homes & Apartments', text: 'Gate cameras, video door phones and smart locks.', to: '/industries/residential' },
  { icon: Building2, title: 'Offices', text: 'CCTV, biometric attendance, door access and EPABX.', to: '/industries/offices' },
  { icon: Factory, title: 'Factories & Warehouses', text: 'Perimeter night-vision cameras and shift attendance.', to: '/industries/factories' },
  { icon: Building, title: 'Housing Societies', text: 'Gate and basement CCTV with flat-to-gate intercom.', to: '/industries/residential' },
]

const MORE_LINKS = [
  { to: '/services/vdp', label: 'Video Door Phones' },
  { to: '/services/networking', label: 'Networking & Structured Cabling' },
  { to: '/services/amc', label: 'Annual Maintenance (AMC)' },
  { to: '/services', label: 'All Services' },
  { to: '/projects', label: 'Completed Projects' },
]

// A full-width coloured band with the page's content width inside it.
function Band({ tone = 'white', children }) {
  return (
    <section className={`gf-band gf-band--${tone}`}>
      <div className="gf-band-inner">{children}</div>
    </section>
  )
}

function SolutionCard({ item }) {
  return (
    <article className="gf-sol-card">
      <div>
        <span className="gf-icon-badge" aria-hidden="true"><item.icon size={20} /></span>
        <h2>{item.title}</h2>
        <p>{item.summary}</p>
        <ul>
          {item.points.map(point => (
            <li key={point}><Check size={14} strokeWidth={3} aria-hidden="true" />{point}</li>
          ))}
        </ul>
      </div>
      <Link to={item.to}>{item.link} <ChevronRight size={14} aria-hidden="true" /></Link>
    </article>
  )
}

function HowItWorks() {
  return (
    <Band tone="soft">
      <h2 className="gf-band-title">How It Works</h2>
      <ol className="gf-steps-strip">
        {STEPS.map((step, index) => (
          <li key={step.title}>
            <span className="gf-step-num">0{index + 1}</span>
            <span className="gf-icon-badge" aria-hidden="true"><step.icon size={18} /></span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <ArrowRight className="gf-step-arrow" size={18} aria-hidden="true" />
          </li>
        ))}
      </ol>
    </Band>
  )
}

function SiteTypes() {
  return (
    <Band>
      <h2 className="gf-band-title">Security Systems for Homes, Offices, Factories &amp; Societies</h2>
      <div className="gf-type-grid">
        {SITE_TYPES.map(type => (
          <Link key={type.title} to={type.to} className="gf-type-card">
            <span className="gf-icon-badge" aria-hidden="true"><type.icon size={18} /></span>
            <span>
              <h3>{type.title}</h3>
              <p>{type.text}</p>
            </span>
          </Link>
        ))}
      </div>
    </Band>
  )
}

function CoverageSection() {
  return (
    <Band tone="soft">
      <div className="gf-band-head">
        <div>
          <h2 className="gf-band-title">Areas We Cover in Delhi-NCR</h2>
          <p className="gf-band-lead">Across Delhi, including East Delhi and Shahdara, and all major NCR cities.</p>
        </div>
        <span className="gf-dispatch-badge"><Zap size={14} aria-hidden="true" /> Same-Day Technician Dispatch</span>
      </div>
      <div className="gf-city-grid">
        {SERVICE_AREAS.map(area => (
          <Link key={area.slug} to={`/cctv-installation/${area.slug}`} className="gf-city-card">
            <MapPin size={18} aria-hidden="true" />
            <span>
              <strong>{area.name}</strong>
              <small>CCTV Installation in {area.name}</small>
            </span>
            <ChevronRight size={16} aria-hidden="true" />
          </Link>
        ))}
      </div>
      <nav className="gf-more-strip" aria-label="More from OM Communication Works">
        <span>More from OM Communication Works</span>
        {MORE_LINKS.map(l => <Link key={l.to} to={l.to}>{l.label}</Link>)}
      </nav>
    </Band>
  )
}

function CtaBanner() {
  return (
    <Band tone="dark">
      <div className="gf-cta">
        <div>
          <h2>Need a CCTV, biometric or EPABX technician in Delhi-NCR?</h2>
          <p>Tell us what you need and our team will call you back.</p>
        </div>
        <div className="gf-cta-actions">
          <a className="btn-primary" href="#gf-form-card">Book a site visit <ChevronRight size={16} aria-hidden="true" /></a>
          <a className="gf-cta-call" href="tel:+917217715296"><Phone size={16} aria-hidden="true" /> +91 72177 15296</a>
        </div>
      </div>
    </Band>
  )
}

function SeoContent() {
  return (
    <>
      <Band>
        <h2 className="gf-seo-title">CCTV, Biometric &amp; EPABX Solutions for Homes and Businesses in Delhi-NCR</h2>
        <p className="gf-band-lead">
          Installing and maintaining security and telecom systems across Delhi, Noida, Gurugram, Ghaziabad and Faridabad for over 15 years.
        </p>
        <div className="gf-sol-grid">
          {SOLUTIONS.map(item => <SolutionCard key={item.title} item={item} />)}
        </div>
      </Band>
      <HowItWorks />
      <SiteTypes />
      <CoverageSection />
      <Band>
        <h2 className="gf-band-title">Frequently Asked Questions</h2>
        <FaqAccordion />
      </Band>
      <CtaBanner />
    </>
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
            <div className="eyebrow gf-eyebrow">Book a site visit</div>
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
                Book a site visit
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

      </div>

      <SeoContent />
      <Footer />
    </div>
  )
}
