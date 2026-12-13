import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SERVICE_AREAS } from '../data/serviceAreas'
import { CheckCircle2, ChevronRight, Phone } from 'lucide-react'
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
  { id: 'cctv', label: 'CCTV Surveillance', service: 'CCTV Surveillance' },
  { id: 'biometric', label: 'Biometric / Access Control', service: 'Biometric Access Control' },
  { id: 'epabx', label: 'EPABX / Intercom', service: 'EPABX & Telecom' },
  { id: 'complete', label: 'Complete Security Setup', service: 'Complete Security Setup' },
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
    a: 'We serve Delhi (all areas), Noida, Greater Noida, Gurugram, Ghaziabad, and Faridabad.',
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

function PillGroup({ options, value, onChange }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {options.map(opt => {
        const active = value === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(active ? null : opt.id)}
            style={{
              padding: '7px 14px',
              borderRadius: 20,
              cursor: 'pointer',
              fontSize: '0.82rem',
              fontWeight: active ? 700 : 500,
              whiteSpace: 'nowrap',
              border: `1.5px solid ${active ? 'var(--red-primary)' : 'var(--border-color)'}`,
              background: active ? 'var(--red-primary)' : 'var(--bg-card)',
              color: active ? '#fff' : 'var(--text-secondary)',
              transition: 'all 0.15s',
            }}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

function SelectorPanel({ space, system, req, setSpace, setSystem, setReq }) {
  const stepLabel = {
    fontSize: '0.7rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    marginBottom: 10,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div>
        <div style={stepLabel}>Step 1 — Your Space</div>
        <PillGroup options={SPACE_OPTIONS} value={space} onChange={setSpace} />
      </div>
      <div>
        <div style={stepLabel}>Step 2 — System Needed</div>
        <PillGroup options={SYSTEM_OPTIONS} value={system} onChange={setSystem} />
      </div>
      <div>
        <div style={stepLabel}>Step 3 — Requirement</div>
        <PillGroup options={REQ_OPTIONS} value={req} onChange={setReq} />
      </div>
    </div>
  )
}

function QuoteTag({ space, system, req }) {
  const tags = [
    SPACE_OPTIONS.find(o => o.id === space)?.label,
    SYSTEM_OPTIONS.find(o => o.id === system)?.label,
    REQ_OPTIONS.find(o => o.id === req)?.label,
  ].filter(Boolean)

  if (!tags.length) {
    return (
      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 16, fontStyle: 'italic' }}>
        Select your requirements on the left to personalize this form.
      </div>
    )
  }

  return (
    <div style={{ marginBottom: 16, padding: '10px 14px', background: 'var(--bg-blush)', border: '1px solid var(--border-red)', borderRadius: 8 }}>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--red-primary)', marginBottom: 6 }}>
        Quote for
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tags.map((t, i) => (
          <span
            key={i}
            style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)', background: 'var(--bg-card)', border: '1px solid var(--border-red)', borderRadius: 4, padding: '2px 8px' }}
          >
            {t}
          </span>
        ))}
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
      await api.post('/public/inquiries', {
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
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <QuoteTag space={space} system={system} req={req} />

      <input
        className="form-input"
        type="text"
        placeholder="Full Name *"
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        required
        style={{ width: '100%' }}
      />
      <input
        className="form-input"
        type="tel"
        placeholder="Phone / WhatsApp Number *"
        value={form.phone}
        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
        required
        style={{ width: '100%' }}
      />
      <input
        className="form-input"
        type="text"
        placeholder="Area / City in Delhi-NCR"
        value={form.area}
        onChange={e => setForm(f => ({ ...f, area: e.target.value }))}
        style={{ width: '100%' }}
      />

      <button
        type="submit"
        className="btn-primary"
        disabled={loading}
        style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: '0.95rem', fontWeight: 700, marginTop: 4, opacity: loading ? 0.6 : 1 }}
      >
        {loading ? 'Submitting…' : 'Get Instant Callback'}
        {!loading && <ChevronRight size={16} />}
      </button>

      <a
        href={`https://wa.me/${WA_NUMBER}?text=${waText}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          padding: '11px',
          borderRadius: 8,
          border: '1.5px solid #25D366',
          background: 'transparent',
          color: '#16a34a',
          textDecoration: 'none',
          fontWeight: 700,
          fontSize: '0.88rem',
          transition: 'background 0.15s',
        }}
      >
        <Phone size={15} /> Chat on WhatsApp
      </a>

      <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textAlign: 'center', margin: 0 }}>
        No spam. We only contact you about your enquiry.
      </p>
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
          <div key={i} style={{ borderRadius: 8, border: '1px solid var(--border-light)', overflow: 'hidden' }}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '14px 18px',
                background: open === i ? 'var(--bg-surface)' : 'var(--bg-card)',
                border: 'none',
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
              <span>{faq.q}</span>
              <ChevronRight
                size={16}
                style={{ flexShrink: 0, marginTop: 2, transform: open === i ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s', color: 'var(--text-muted)' }}
              />
            </button>
            {open === i && (
              <div style={{ padding: '12px 18px 16px', background: 'var(--bg-surface)', fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function SeoContent() {
  return (
    <section style={{ marginTop: 80, borderTop: '1px solid var(--border-light)', paddingTop: 56 }}>
      <h2 style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)', fontWeight: 900, margin: '0 0 12px', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
        Security &amp; Telecom Solutions for Homes and Businesses in Delhi-NCR
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.7, maxWidth: 760, margin: '0 0 44px' }}>
        OM Communication Works has been installing and maintaining CCTV, EPABX, biometric access control, and structured cabling systems across Delhi, Noida, Gurugram, Ghaziabad, and Faridabad for over 15 years. Our technicians handle residential, commercial, and industrial sites.
      </p>

      <div className="gf-seo-grid">
        <div>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 10px', color: 'var(--text-primary)' }}>
            For Homes &amp; Small Offices
          </h2>
          <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
            Protect your home, apartment, or small office with a compact CCTV system, video door phone, or biometric lock. Our residential packages include HD cameras, night vision, mobile remote viewing, and cloud backup options. Installation is clean, fast, and minimally invasive. We also cover routine servicing and AMC plans to keep your system running year-round.
          </p>
        </div>
        <div>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 800, margin: '0 0 10px', color: 'var(--text-primary)' }}>
            For Businesses, Societies &amp; Industrial Sites
          </h2>
          <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
            Secure your office, housing society, school, factory, or multi-branch setup with a scalable CCTV network, EPABX phone system, or integrated access control. We handle structured cabling, server room networking, and turnkey build-outs for large campuses. All enterprise projects include commissioning, staff training, and an optional ongoing maintenance contract.
          </p>
        </div>
      </div>

      <div style={{ margin: '48px 0' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 14px', color: 'var(--text-primary)' }}>
          Service Areas in Delhi-NCR
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {SERVICE_AREAS.map(area => (
            <Link
              key={area.slug}
              to={`/cctv-installation/${area.slug}`}
              style={{ padding: '6px 16px', borderRadius: 20, fontSize: '0.84rem', fontWeight: 600, background: 'var(--bg-surface)', border: '1px solid var(--border-light)', color: 'var(--text-secondary)', textDecoration: 'none' }}
            >
              {area.name}
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 16px', color: 'var(--text-primary)' }}>
          Frequently Asked Questions
        </h2>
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
  const [space, setSpace] = useState(null)
  const [system, setSystem] = useState(null)
  const [req, setReq] = useState(null)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-white)', color: 'var(--text-primary)' }}>
      <SEO
        title="CCTV, EPABX & Security Installation in Delhi-NCR | OM Communication Works"
        description="Book CCTV installation, EPABX system, biometric access control, or security maintenance in Delhi, Noida, Gurugram & NCR. Get a free callback in 30 minutes."
        canonical="/get-help"
      />
      <Navbar />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(96px, 14vw, 120px) 20px 100px' }}>
        <div className="eyebrow">Book a Service</div>
        <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.3rem)', fontWeight: 900, margin: '8px 0 10px', letterSpacing: '-0.025em', color: 'var(--text-primary)', maxWidth: 680, lineHeight: 1.2 }}>
          CCTV, EPABX &amp; Security System Services in Delhi-NCR
        </h1>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '0 0 12px' }}>
          {TRUST_ITEMS.map(t => (
            <span key={t.label} style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--red-primary)', background: 'var(--bg-blush)', border: '1px solid var(--border-red)', borderRadius: 4, padding: '3px 9px' }}>
              {t.label}
            </span>
          ))}
        </div>

        <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 580, margin: '0 0 40px' }}>
          Tell us what you need and our team will call you back.
        </p>

        <div className="gf-layout">
          <SelectorPanel
            space={space}
            system={system}
            req={req}
            setSpace={setSpace}
            setSystem={setSystem}
            setReq={setReq}
          />

          <div style={{ position: 'sticky', top: 100 }} id="gf-form-card">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-light)', borderRadius: 14, padding: 24, boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: 4 }}>
                Get Instant Callback
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: 16 }}>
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
